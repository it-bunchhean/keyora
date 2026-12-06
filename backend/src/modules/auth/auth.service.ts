import bcrypt from "bcrypt";
import { prisma } from "../../lib/prisma";

import {
  generateAccessToken,
  generateRefreshToken,
  hashRefreshToken,
} from "../../utils/token";

import type {
  RegisterDto,
  LoginDto,
  AuthResponse,
} from "./auth.model";

const REFRESH_TOKEN_DAYS = 7;

// REGISTER
export const register = async (data: RegisterDto) => {
  const email = data.email.trim().toLowerCase();
  const username = data.username.trim().toLowerCase();

  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [
        { email },
        { username },
      ],
    },
  });

  if (existingUser) {
    throw new Error("Email or username already exists");
  }

  const hashedPassword = await bcrypt.hash(data.password, 12);

  const user = await prisma.user.create({
    data: {
      first_name: data.first_name,
      last_name: data.last_name,
      username,
      email,
      password: hashedPassword,
      role: "CUSTOMER",
    },
  });

  const { password, ...publicUser } = user;

  return publicUser;
};

// LOGIN
export const login = async (
  data: LoginDto
): Promise<AuthResponse> => {
  const email = data.email.trim().toLowerCase();

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const passwordMatch = await bcrypt.compare(
    data.password,
    user.password
  );

  if (!passwordMatch) {
    throw new Error("Invalid email or password");
  }

  const accessToken = generateAccessToken(
    user.id,
    user.role
  );

  const refreshToken = generateRefreshToken();

  const tokenHash = hashRefreshToken(refreshToken);

  const expiresAt = new Date(
    Date.now() + REFRESH_TOKEN_DAYS * 24 * 60 * 60 * 1000
  );

  await prisma.refreshToken.create({
    data: {
      user_id: user.id,
      token_hash: tokenHash,
      expires_at: expiresAt,
    },
  });

  return {
    accessToken,
    refreshToken,
    tokenType: "Bearer",
    expiresIn: 900,
  };
};

// REFRESH
export const refresh = async (token: string): Promise<AuthResponse> => {
  const tokenHash = hashRefreshToken(token);

  const storedToken = await prisma.refreshToken.findUnique({
    where: {
      token_hash: tokenHash,
    },
    include: {
      user: true,
    },
  });

  if (
    !storedToken ||
    storedToken.revoked_at ||
    storedToken.expires_at <= new Date()
  ) {
    throw new Error("Invalid or expired refresh token");
  }

  const newRefreshToken = generateRefreshToken();
  const newTokenHash = hashRefreshToken(newRefreshToken);

  const expiresAt = new Date(
    Date.now() + REFRESH_TOKEN_DAYS * 24 * 60 * 60 * 1000
  );

  const accessToken = generateAccessToken(
    storedToken.user.id,
    storedToken.user.role
  );

  await prisma.$transaction(async (tx) => {
    // Revoke the old refresh token.
    const revoked = await tx.refreshToken.updateMany({
      where: {
        id: storedToken.id,
        revoked_at: null,
        expires_at: {
          gt: new Date(),
        },
      },
      data: {
        revoked_at: new Date(),
      },
    });

    if (revoked.count !== 1) {
      throw new Error("Refresh token has already been used");
    }

    // Save the replacement refresh token.
    await tx.refreshToken.create({
      data: {
        user_id: storedToken.user.id,
        token_hash: newTokenHash,
        expires_at: expiresAt,
      },
    });
  });

  return {
    accessToken,
    refreshToken: newRefreshToken,
    tokenType: "Bearer",
    expiresIn: 900,
  };
};

export const revokeRefreshToken = async (token: string): Promise<void> => {
  await prisma.refreshToken.updateMany({
    where: { token_hash: hashRefreshToken(token), revoked_at: null },
    data: { revoked_at: new Date() },
  });
};

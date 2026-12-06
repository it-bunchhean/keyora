import { prisma } from "../../lib/prisma";

export const findUserByEmail = async (email: string) => {
  return prisma.user.findUnique({
    where: { email },
  });
};

export const createRefreshToken = async (userId: string, tokenHash: string, expiresAt: Date) => {
  return prisma.refreshToken.create({
    data: {
      user_id: userId,
      token_hash: tokenHash,
      expires_at: expiresAt,
    },
  });
};

export const findRefreshToken = async (tokenHash: string) => {
  return prisma.refreshToken.findUnique({
    where: {
      token_hash: tokenHash,
    },
    include: {
      user: true,
    },
  });
};

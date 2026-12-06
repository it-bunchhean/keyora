import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import authConfig from "../config/auth.config";

export const generateAccessToken = (userId: string, role: string): string => {
  return jwt.sign(
    {
      sub: userId,
      role,
    },
    authConfig.secret,
    {
      expiresIn: "15m",
    }
  );
};

export const generateRefreshToken = (): string => {
  return crypto.randomBytes(64).toString("hex");
};

export const hashRefreshToken = (token: string): string => {
  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
};

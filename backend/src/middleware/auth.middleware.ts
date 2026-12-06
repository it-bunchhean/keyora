import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import authConfig from "../config/auth.config";
import Send from "../utils/response.utils";

declare global {
  namespace Express {
    interface Request { userId?: string }
  }
}

const tokenFromCookie = (req: Request, name: string): string | undefined => {
  const cookies = (req as Request & { cookies?: Record<string, string> }).cookies;
  if (cookies?.[name]) return cookies[name];
  const rawCookie = req.headers.cookie;
  if (!rawCookie) return undefined;
  const pair = rawCookie.split(";").map((part) => part.trim()).find((part) => part.startsWith(`${name}=`));
  return pair ? decodeURIComponent(pair.slice(name.length + 1)) : undefined;
};

const verifyToken = (token: string, secret: string): string | undefined => {
  const payload = jwt.verify(token, secret);
  if (typeof payload === "string") return undefined;
  const userId = (payload as JwtPayload & { userId?: unknown }).userId ?? payload.sub;
  return typeof userId === "string" ? userId : undefined;
};

class AuthMiddleware {
  static authenticateUser = (req: Request, res: Response, next: NextFunction): void => {
    const token = tokenFromCookie(req, "accessToken");
    if (!token) { Send.unauthorized(res, null); return; }
    try {
      const userId = verifyToken(token, authConfig.secret);
      if (!userId) { Send.unauthorized(res, null); return; }
      req.userId = userId;
      next();
    } catch {
      Send.unauthorized(res, null);
    }
  };

  static refreshTokenValidation = (req: Request, res: Response, next: NextFunction): void => {
    const token = tokenFromCookie(req, "refreshToken");
    if (!token) { Send.unauthorized(res, null, "No refresh token provided"); return; }
    try {
      const userId = verifyToken(token, authConfig.refresh_secret);
      if (!userId) { Send.unauthorized(res, null, "Invalid or expired refresh token"); return; }
      req.userId = userId;
      next();
    } catch {
      Send.unauthorized(res, null, "Invalid or expired refresh token");
    }
  };
}

export default AuthMiddleware;

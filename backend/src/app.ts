import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes";
import userRoutes from "./modules/users/users.routes";
import errorMiddleware from "./middleware/error.middleware";

const app = express();
app.use(express.json());
app.use((req, _res, next) => {
  const cookies: Record<string, string> = {};
  for (const part of (req.headers.cookie ?? "").split(";")) {
    const separator = part.indexOf("=");
    if (separator > 0) cookies[part.slice(0, separator).trim()] = decodeURIComponent(part.slice(separator + 1).trim());
  }
  (req as express.Request & { cookies: Record<string, string> }).cookies = cookies;
  next();
});
app.use(cors({
  origin: process.env.FRONTEND_URL ?? "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  credentials: true,
}));
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use(errorMiddleware);

export default app;

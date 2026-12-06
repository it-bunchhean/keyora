import { ErrorRequestHandler } from "express";
import AppError from "../utils/appError";

const errorMiddleware: ErrorRequestHandler = (error, _req, res, _next) => {
  const message = error instanceof Error ? error.message : "Internal server error";
  const statusCode = error instanceof AppError ? error.statusCode : 500;
  res.status(statusCode).json({ error: message });
};

export default errorMiddleware;

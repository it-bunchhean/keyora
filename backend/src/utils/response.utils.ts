import { Response } from "express";

class Send {
  static success(res: Response, data: unknown, _message?: string, status = 200): void {
    res.status(status).json({ data });
  }

  static error(res: Response, messageOrData: unknown, messageOrStatus?: string | number, status = 500): void {
    const message = typeof messageOrStatus === "string"
      ? messageOrStatus
      : typeof messageOrData === "string" ? messageOrData : "Internal server error";
    const responseStatus = typeof messageOrStatus === "number" ? messageOrStatus : status;
    res.status(responseStatus).json({ error: message });
  }

  static notFound(res: Response, _data?: unknown, message = "Not found"): void {
    Send.error(res, message, 404);
  }

  static unauthorized(res: Response, _data?: unknown, message = "Unauthorized"): void {
    Send.error(res, message, 401);
  }

  static validationErrors(res: Response, errors: Record<string, string[]>): void {
    res.status(422).json({ error: "Validation error", details: errors });
  }

  static forbidden(res: Response, _data?: unknown, message = "Forbidden"): void {
    Send.error(res, message, 403);
  }

  static badRequest(res: Response, _data?: unknown, message = "Bad request"): void {
    Send.error(res, message, 400);
  }
}

export default Send;

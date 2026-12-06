export default class AppError extends Error {
  constructor(message: string, public readonly statusCode = 500) {
    super(message);
    this.name = "AppError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

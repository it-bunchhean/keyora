type LogContext = Record<string, unknown>;

const format = (message: string, context?: LogContext): string =>
  context ? `${message} ${JSON.stringify(context)}` : message;

const logger = {
  info: (message: string, context?: LogContext): void => console.info(format(message, context)),
  warn: (message: string, context?: LogContext): void => console.warn(format(message, context)),
  error: (message: string, context?: LogContext): void => console.error(format(message, context)),
};

export default logger;

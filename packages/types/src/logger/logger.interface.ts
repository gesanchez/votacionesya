export interface LogContext {
  [key: string]: unknown;
}

export interface ILogger {
  info(message: string): void;
  info(context: LogContext, message: string): void;
  
  error(message: string): void;
  error(context: LogContext, message: string): void;
  
  warn(message: string): void;
  warn(context: LogContext, message: string): void;
  
  debug(message: string): void;
  debug(context: LogContext, message: string): void;
}
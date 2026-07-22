import { ILogger, LogContext } from '@votacionesya/types';
import { logger as pinoInstance } from '../../config/logger';

export class PinoLoggerAdapter implements ILogger {
  
  info(message: string): void;
  info(context: LogContext, message: string): void;
  info(contextOrMessage: unknown, message?: string): void {
    if (message) {
      pinoInstance.info(contextOrMessage as object, message);
    } else {
      pinoInstance.info(contextOrMessage as string);
    }
  }

  error(message: string): void;
  error(context: LogContext, message: string): void;
  error(contextOrMessage: unknown, message?: string): void {
    if (message) {
      pinoInstance.error(contextOrMessage as object, message);
    } else {
      pinoInstance.error(contextOrMessage as string);
    }
  }

  warn(message: string): void;
  warn(context: LogContext, message: string): void;
  warn(contextOrMessage: unknown, message?: string): void {
    if (message) {
      pinoInstance.warn(contextOrMessage as object, message);
    } else {
      pinoInstance.warn(contextOrMessage as string);
    }
  }

  debug(message: string): void;
  debug(context: LogContext, message: string): void;
  debug(contextOrMessage: unknown, message?: string): void {
    if (message) {
      pinoInstance.debug(contextOrMessage as object, message);
    } else {
      pinoInstance.debug(contextOrMessage as string);
    }
  }
}

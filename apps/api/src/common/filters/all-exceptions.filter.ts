import {
  Inject,
  Logger,
  HttpException,
  type ExceptionFilter,
  type ArgumentsHost,
} from '@nestjs/common';

export class AllExceptionsFilter implements ExceptionFilter {
  constructor(@Inject(Logger) private readonly logger: Logger) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const requestId =
      (request as { id?: string }).id ??
      (request.headers as Record<string, unknown>)['x-request-id'] ??
      'unknown';

    let statusCode = 500;
    let code = 'INTERNAL_ERROR';
    let message = 'Internal server error';
    let details: unknown = null;

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      const rawResponse = exception.getResponse();
      if (typeof rawResponse === 'string') {
        message = rawResponse;
      } else if (rawResponse && typeof rawResponse === 'object') {
        const obj = rawResponse as { message?: unknown; details?: unknown };
        if (typeof obj.message === 'string') {
          message = obj.message;
        } else if (Array.isArray(obj.message)) {
          message = obj.message.join(', ');
        }
        details = obj.details ?? null;
      }
      const codeMap: Record<number, string> = {
        400: 'VALIDATION_FAILED',
        401: 'UNAUTHENTICATED',
        403: 'FORBIDDEN',
        404: 'NOT_FOUND',
        409: 'CONFLICT',
      };
      code = codeMap[statusCode] ?? 'INTERNAL_ERROR';
    } else if (exception instanceof Error) {
      message = exception.message;
      this.logger.error(
        `Unhandled exception [${requestId}] ${exception.message}`,
        exception.stack,
        'AllExceptionsFilter',
      );
    } else {
      this.logger.error(
        `Unhandled non-Error exception [${requestId}]: ${String(exception)}`,
        undefined,
        'AllExceptionsFilter',
      );
    }

    response.status(statusCode).json({ error: { code, message, details, requestId } });
  }
}

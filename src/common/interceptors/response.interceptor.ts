import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { map, Observable } from 'rxjs';

export interface ResponsePayload<T> {
  message?: string;
  data?: T;
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<
  T | ResponsePayload<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<Record<string, unknown>> {
    const http = context.switchToHttp();
    const request = http.getRequest<Request>();
    const response = http.getResponse<Response>();

    return next.handle().pipe(
      map((body: T | ResponsePayload<T>) => {
        const isPayload =
          body &&
          typeof body === 'object' &&
          ('data' in body || 'message' in body);
        const payload = isPayload
          ? (body as ResponsePayload<T>)
          : ({ data: body } as ResponsePayload<T>);

        return {
          success: true,
          statusCode: response.statusCode,
          message: payload.message ?? 'Request successful',
          data: payload.data ?? null,
          timestamp: new Date().toISOString(),
          path: request.originalUrl,
        };
      }),
    );
  }
}

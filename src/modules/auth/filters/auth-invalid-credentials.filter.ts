import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import { Response } from 'express';
import { AuthInvalidCredentialsException } from '../exceptions/auth-invalid-credentials.exception.js';

@Catch(AuthInvalidCredentialsException)
export class AuthInvalidCredentialsErrorFilter implements ExceptionFilter {
  catch(exception: AuthInvalidCredentialsException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    response.status(401).json({
      statusCode: 401,
      message: exception.message,
    });
  }
}

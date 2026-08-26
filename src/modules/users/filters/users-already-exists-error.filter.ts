import { ExceptionFilter, Catch, ArgumentsHost } from '@nestjs/common';
import { Response } from 'express';
import { UsersAlreadyExistException } from '../exceptions/users-already-exists.exception';

@Catch(UsersAlreadyExistException)
export class UsersAlreadyExistErrorFilter implements ExceptionFilter {
  catch(exception: UsersAlreadyExistException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    response.status(409).json({
      statusCode: 409,
      message: exception.message,
    });
  }
}

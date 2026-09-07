import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UsersAlreadyExistErrorFilter } from './modules/users/filters/users-already-exists-error.filter';
import { ValidationPipe } from '@nestjs/common';
import { AuthInvalidCredentialsErrorFilter } from './modules/auth/filters/auth-invalid-credentials.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(
    new UsersAlreadyExistErrorFilter(),
    new AuthInvalidCredentialsErrorFilter(),
  );
  app.useGlobalPipes(
    new ValidationPipe({
      errorHttpStatusCode: 422,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );
  app.enableCors({
    origin: process.env.CORS_ORIGIN ?? 'http://localhost:3000',
    credentials: true,
  });
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UsersAlreadyExistErrorFilter } from './modules/users/filters/users-already-exists-error.filter';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new UsersAlreadyExistErrorFilter());
  app.useGlobalPipes(
    new ValidationPipe({
      errorHttpStatusCode: 422,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

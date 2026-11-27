import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      // Remove incoming properties that have no validation decorators
      // in the DTO.
      whitelist: true,
      // With whitelist enabled, reject extra properties instead
      // of silently removing them. - Shows ERROR
      forbidNonWhitelisted: true,

      // If you want that the errors don't show up to other, keep this true but for dev, keep it false
      disableErrorMessages: false
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();

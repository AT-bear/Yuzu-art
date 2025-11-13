import { NestFactory } from '@nestjs/core';
import { MicroLoggingModule } from './micro-logging.module';

async function bootstrap() {
  const app = await NestFactory.create(MicroLoggingModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();

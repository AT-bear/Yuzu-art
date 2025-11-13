import { NestFactory } from '@nestjs/core';
import { MicroAuthModule } from './micro-auth.module';

async function bootstrap() {
  const app = await NestFactory.create(MicroAuthModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();

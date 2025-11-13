import { NestFactory } from '@nestjs/core';
import { MicroProductModule } from './micro-product.module';

async function bootstrap() {
  const app = await NestFactory.create(MicroProductModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();

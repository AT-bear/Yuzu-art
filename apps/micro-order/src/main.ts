import { NestFactory } from '@nestjs/core';
import { MicroOrderModule } from './micro-order.module';

async function bootstrap() {
  const app = await NestFactory.create(MicroOrderModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();

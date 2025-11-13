import { NestFactory } from '@nestjs/core';
import { MicroPaymentModule } from './micro-payment.module';

async function bootstrap() {
  const app = await NestFactory.create(MicroPaymentModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();

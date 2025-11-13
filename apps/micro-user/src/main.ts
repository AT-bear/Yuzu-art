import { NestFactory } from '@nestjs/core';
import { MicroUserModule } from './micro-user.module';

async function bootstrap() {
  const app = await NestFactory.create(MicroUserModule);
  await app.listen(3000);
}
bootstrap();

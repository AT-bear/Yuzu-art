import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import {ConfigModule} from "@nestjs/config";
import { EmailController } from './email/email.controller';
@Module({
  imports: [
      ConfigModule.forRoot({
        isGlobal: true,
      }),
  ],
  controllers: [AppController, EmailController],
  providers: [AppService],
})
export class AppModule {}

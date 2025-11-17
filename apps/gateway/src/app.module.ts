import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import {ConfigModule} from "@nestjs/config";
import { EmailController } from './email/email.controller';
import { UserController } from './user/user.controller';
@Module({
  imports: [
      ConfigModule.forRoot({
        isGlobal: true,
      }),
  ],
  controllers: [AppController, EmailController,UserController],
  providers: [AppService],
})
export class AppModule {}

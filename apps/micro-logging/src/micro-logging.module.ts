import { Module } from '@nestjs/common';
import { MicroLoggingController } from './micro-logging.controller';
import { MicroLoggingService } from './micro-logging.service';

@Module({
  imports: [],
  controllers: [MicroLoggingController],
  providers: [MicroLoggingService],
})
export class MicroLoggingModule {}

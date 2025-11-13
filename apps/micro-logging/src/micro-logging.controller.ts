import { Controller, Get } from '@nestjs/common';
import { MicroLoggingService } from './micro-logging.service';

@Controller()
export class MicroLoggingController {
  constructor(private readonly microLoggingService: MicroLoggingService) {}

  @Get()
  getHello(): string {
    return this.microLoggingService.getHello();
  }
}

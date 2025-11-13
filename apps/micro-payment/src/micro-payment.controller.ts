import { Controller, Get } from '@nestjs/common';
import { MicroPaymentService } from './micro-payment.service';

@Controller()
export class MicroPaymentController {
  constructor(private readonly microPaymentService: MicroPaymentService) {}

  @Get()
  getHello(): string {
    return this.microPaymentService.getHello();
  }
}

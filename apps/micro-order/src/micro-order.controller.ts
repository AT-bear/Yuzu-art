import { Controller, Get } from '@nestjs/common';
import { MicroOrderService } from './micro-order.service';

@Controller()
export class MicroOrderController {
  constructor(private readonly microOrderService: MicroOrderService) {}

  @Get()
  getHello(): string {
    return this.microOrderService.getHello();
  }
}

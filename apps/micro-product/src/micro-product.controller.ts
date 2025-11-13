import { Controller, Get } from '@nestjs/common';
import { MicroProductService } from './micro-product.service';

@Controller()
export class MicroProductController {
  constructor(private readonly microProductService: MicroProductService) {}

  @Get()
  getHello(): string {
    return this.microProductService.getHello();
  }
}

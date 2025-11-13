import { Module } from '@nestjs/common';
import { MicroOrderController } from './micro-order.controller';
import { MicroOrderService } from './micro-order.service';

@Module({
  imports: [],
  controllers: [MicroOrderController],
  providers: [MicroOrderService],
})
export class MicroOrderModule {}

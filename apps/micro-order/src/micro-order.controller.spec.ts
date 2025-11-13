import { Test, TestingModule } from '@nestjs/testing';
import { MicroOrderController } from './micro-order.controller';
import { MicroOrderService } from './micro-order.service';

describe('MicroOrderController', () => {
  let microOrderController: MicroOrderController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [MicroOrderController],
      providers: [MicroOrderService],
    }).compile();

    microOrderController = app.get<MicroOrderController>(MicroOrderController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(microOrderController.getHello()).toBe('Hello World!');
    });
  });
});

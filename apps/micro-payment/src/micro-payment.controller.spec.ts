import { Test, TestingModule } from '@nestjs/testing';
import { MicroPaymentController } from './micro-payment.controller';
import { MicroPaymentService } from './micro-payment.service';

describe('MicroPaymentController', () => {
  let microPaymentController: MicroPaymentController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [MicroPaymentController],
      providers: [MicroPaymentService],
    }).compile();

    microPaymentController = app.get<MicroPaymentController>(MicroPaymentController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(microPaymentController.getHello()).toBe('Hello World!');
    });
  });
});

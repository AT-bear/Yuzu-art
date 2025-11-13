import { Test, TestingModule } from '@nestjs/testing';
import { MicroProductController } from './micro-product.controller';
import { MicroProductService } from './micro-product.service';

describe('MicroProductController', () => {
  let microProductController: MicroProductController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [MicroProductController],
      providers: [MicroProductService],
    }).compile();

    microProductController = app.get<MicroProductController>(MicroProductController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(microProductController.getHello()).toBe('Hello World!');
    });
  });
});

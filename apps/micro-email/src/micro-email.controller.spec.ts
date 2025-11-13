import { Test, TestingModule } from '@nestjs/testing';
import { MicroEmailController } from './micro-email.controller';
import { MicroEmailService } from './micro-email.service';

describe('MicroEmailController', () => {
  let microEmailController: MicroEmailController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [MicroEmailController],
      providers: [MicroEmailService],
    }).compile();

    microEmailController = app.get<MicroEmailController>(MicroEmailController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(microEmailController.getHello()).toBe('Hello World!');
    });
  });
});

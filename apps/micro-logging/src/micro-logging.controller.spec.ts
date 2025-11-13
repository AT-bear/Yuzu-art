import { Test, TestingModule } from '@nestjs/testing';
import { MicroLoggingController } from './micro-logging.controller';
import { MicroLoggingService } from './micro-logging.service';

describe('MicroLoggingController', () => {
  let microLoggingController: MicroLoggingController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [MicroLoggingController],
      providers: [MicroLoggingService],
    }).compile();

    microLoggingController = app.get<MicroLoggingController>(MicroLoggingController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(microLoggingController.getHello()).toBe('Hello World!');
    });
  });
});

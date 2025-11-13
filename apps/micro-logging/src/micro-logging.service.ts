import { Injectable } from '@nestjs/common';

@Injectable()
export class MicroLoggingService {
  getHello(): string {
    return 'Hello World!';
  }
}

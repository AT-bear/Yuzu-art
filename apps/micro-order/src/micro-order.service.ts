import { Injectable } from '@nestjs/common';

@Injectable()
export class MicroOrderService {
  getHello(): string {
    return 'Hello World!';
  }
}

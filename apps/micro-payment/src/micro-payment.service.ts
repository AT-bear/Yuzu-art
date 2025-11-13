import { Injectable } from '@nestjs/common';

@Injectable()
export class MicroPaymentService {
  getHello(): string {
    return 'Hello World!';
  }
}

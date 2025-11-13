import { Injectable } from '@nestjs/common';

@Injectable()
export class MicroProductService {
  getHello(): string {
    return 'Hello World!';
  }
}

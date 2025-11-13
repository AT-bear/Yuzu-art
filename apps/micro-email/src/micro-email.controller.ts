import {Controller, Get} from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { email } from '@libs/common/protos/email/email';
import { MicroEmailService } from './micro-email.service';
type SendEmailRequest = email.SendEmailRequest;


@Controller()
export class MicroEmailController {
  constructor(private readonly microEmailService: MicroEmailService) {}



  @GrpcMethod('EmailService', 'send')
  send(data:SendEmailRequest) {
    console.log('请求参数',data);
    return this.microEmailService.sendWelcomeEmail(data);
  }

}

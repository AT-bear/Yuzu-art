import { Injectable } from '@nestjs/common';
import {InjectQueue} from "@nestjs/bull";
import {type Queue} from "bull";
import {email} from "../../../libs/common/src/protos/email/email";
type SendEmailRequest = email.SendEmailRequest;

@Injectable()
export class MicroEmailService {
  constructor(
      @InjectQueue('smtp') private readonly smtpQueue: Queue,
  ) {}

  async sendWelcomeEmail(data: SendEmailRequest) {
    const job = await this.smtpQueue.add('welcome', { data });
    return  { jobId: job.id };
  }

  async sendResetPasswordEmail(data: SendEmailRequest) {
    const job = await this.smtpQueue.add('reset-password', { data });
    return  { jobId: job.id };
  }
}

import { Body, Controller, OnModuleInit, Post } from '@nestjs/common';
import { EmailService } from './email.service';
import {EmailDto} from './email.dto';
import { ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Client, ClientGrpc } from '@nestjs/microservices';
import { emailGrpcClientOptions } from './email.client';
@ApiTags('邮件服务')
@Controller('email')
export class EmailController implements OnModuleInit{
  @Client(emailGrpcClientOptions)
  private readonly emailClient: ClientGrpc;

  private emailService: EmailService;
  onModuleInit(): any {
    this.emailService = this.emailClient.getService<EmailService>('EmailService');
  }
  @ApiOperation({
    summary: '发送欢迎邮件',
    description: '用户注册成功后发送欢迎邮件（基于 gRPC 类型）',
  })
  @ApiResponse({ status: 200, description: '邮件发送成功' })
  @ApiResponse({ status: 400, description: '参数错误' })
  @ApiBody({ type: EmailDto })
  @Post('send-welcome-email')
  sendWelcomeEmail(@Body() data: EmailDto) {
    return this.emailService.sendWelcomeEmail(data);
  }


}

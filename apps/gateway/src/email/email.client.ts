import { ClientOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';

export  const  emailGrpcClientOptions:ClientOptions = {
  transport: Transport.GRPC,
  options: {
    package: 'email',
    protoPath: join(__dirname, '../../protos/email/email.proto'),
    url: '0.0.0.0:50056',
  },
}
import { NestFactory } from '@nestjs/core';
import { MicroUserModule } from './micro-user.module';
import { Transport } from '@nestjs/microservices';
import { join } from 'path';
import * as process from 'process';
import { CYBER_USER_V1_PACKAGE_NAME } from '@libs/common/protos/user/v1/user';
async function bootstrap() {
  const app = await NestFactory.createMicroservice(MicroUserModule,{
    transport:Transport.GRPC,
    options:{
      package:CYBER_USER_V1_PACKAGE_NAME,
      protoPath:[
        join(process.cwd(),'proto/user/v1/user.proto'),
        join(process.cwd(),'proto/common/v1/common.proto'),
        join(process.cwd(),'proto/common/v1/error.proto'),
        join(process.cwd(),'proto/common/v1/pagination.proto'),
      ],
      url:'0.0.0.0:50052',
    }
  });
  await app.listen();
  console.log('User gRPC service is running on 0.0.0.0:50052');
}
bootstrap();

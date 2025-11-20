import { ClientOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';
import * as process from 'process';
import { CYBER_USER_V1_PACKAGE_NAME } from '@libs/common/protos/user/v1/user';

export  const userGrpcClientOptions:ClientOptions={
  transport: Transport.GRPC,
  options: {
    package: CYBER_USER_V1_PACKAGE_NAME,
    protoPath: join(process.cwd(), 'proto/user/user.proto'),
    url:'user-service:50052'
  },
}
import { Client, ClientGrpc, GrpcOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { Injectable } from '@nestjs/common';
import * as process from 'process';
import { CYBER_USER_V1_PACKAGE_NAME } from '@libs/common/protos/user/v1/user';
@Injectable
export class GrpcClientFactory {
  /**
   * 生成 gRPC 客户端选项
   */
  @Client(generateGrpcOptions('user-service:50052', CYBER_USER_V1_PACKAGE_NAME, 'user', 'v1'))
  public readonly userModuleClient: ClientGrpc;
}


export function generateGrpcOptions(url: string, packageName: string, protoFileName: string,version: string): GrpcOptions {
  return {
    transport: Transport.GRPC,
    options: {
      url,
      package: packageName,
      protoPath: join(process.cwd(),`proto/${protoFileName}/${version}/${protoFileName}.proto`),
      loader: {
        arrays: true
      }
    }
  };
}
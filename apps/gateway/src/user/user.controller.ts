import { UserListRequest, UserListResponse, UserServiceClient } from '@libs/common/protos/user/user';
import { Observable } from 'rxjs';
import { Client, ClientGrpc } from '@nestjs/microservices';
import { Controller, Get, OnModuleInit, Post } from '@nestjs/common';
import { userGrpcClientOptions } from './user.client';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
@ApiTags('用户服务')
@Controller('user')
class UserController implements OnModuleInit {
  @Client(userGrpcClientOptions)
  private readonly userClient:ClientGrpc;

  private userServiceClient: UserServiceClient;
  onModuleInit(): any {
    this.userServiceClient = this.userClient.getService<UserServiceClient>('UserService');
  }

  @ApiOperation({
    summary: '获取用户列表',
    description: '根据分页参数和筛选条件获取用户列表',
  })
  @Post('list')
  getUserList(request: UserListRequest): Observable<UserListResponse> {
    return this.userServiceClient.getUserList(request);
  }



}
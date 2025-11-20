import { Body, Controller, Get, Inject, OnModuleInit, Query } from '@nestjs/common';
import { GetUserListRequest, GetUserListResponse, UserServiceClient } from '@libs/common/protos/user/v1/user';
import { GrpcClientFactory } from '../client/grpcClientFactory';
import { UserListDto } from '../user/userList.dto';
import { Observable } from 'rxjs';
import { PaginationRequest } from '@libs/common/protos/common/v1/pagination';
@Controller('user')
export class UserController implements OnModuleInit {
  private userServiceClient: UserServiceClient;
  constructor(@Inject(GrpcClientFactory) private readonly grpcClientFactory: GrpcClientFactory) {
  }
  onModuleInit(): any {
    this.userServiceClient = this.grpcClientFactory.userModuleClient.getService<UserServiceClient>('UserService');
  }

  @Get('list')
   getUserList(@Query() request:UserListDto): Observable<GetUserListResponse> {

    const pagination: PaginationRequest = {
      page: request.page,
      pageSize: request.pageSize,
    };

    return this.userServiceClient.getUserList({
      pagination,
      ...request
    } as GetUserListRequest);
  }





}
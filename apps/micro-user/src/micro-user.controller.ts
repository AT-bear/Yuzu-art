import { Controller, Get } from '@nestjs/common';
import { MicroUserService } from './micro-user.service';
import { Observable } from 'rxjs';
import {
  CreateUserRequest,
  CreateUserResponse,
  DeleteUserRequest,
  DeleteUserResponse,
  GetUserListRequest, GetUserListResponse,
  GetUserRequest,
  GetUserResponse, UpdateUserRequest, UpdateUserResponse,
  UserServiceController,
  UserServiceControllerMethods,
} from '@libs/common/protos/user/v1/user';
@UserServiceControllerMethods()
@Controller()
export class MicroUserController implements UserServiceController{
  constructor(private readonly microUserService: MicroUserService) {}

  createUser(request: CreateUserRequest): Promise<CreateUserResponse> | Observable<CreateUserResponse> | CreateUserResponse {
    return ;
  }

  deleteUser(request: DeleteUserRequest): Promise<DeleteUserResponse> | Observable<DeleteUserResponse> | DeleteUserResponse {
    return ;
  }

  getUser(request: GetUserRequest): Promise<GetUserResponse> | Observable<GetUserResponse> | GetUserResponse {
    return ;
  }

  getUserList(request: GetUserListRequest): Promise<GetUserListResponse> | Observable<GetUserListResponse> | GetUserListResponse {
    return this.microUserService.list(request);
  }

  updateUser(request: UpdateUserRequest): Promise<UpdateUserResponse> | Observable<UpdateUserResponse> | UpdateUserResponse {
    return ;
  }

}

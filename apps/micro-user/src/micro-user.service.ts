import { Injectable } from '@nestjs/common';
import { UserListRequest, UserListResponse } from '@libs/common/protos/user/user';
import { Observable } from 'rxjs';

@Injectable()
export class MicroUserService {

  getUserList(request: UserListRequest): Promise<UserListResponse> | Observable<UserListResponse> | UserListResponse {
    return {
      page: request.page,
      pageSize: request.pageSize,
      total: 0,
      userList: [],
    } as UserListResponse;
  }



}

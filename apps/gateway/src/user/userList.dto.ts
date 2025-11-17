import { UserListRequest, UserStatus } from '@libs/common/protos/user/user';
import { Timestamp } from '@libs/common/protos/google/protobuf/timestamp';

export class UserListDto implements UserListRequest{
  page: number;
  pageSize: number;
  usernameLike: string;
  status: UserStatus;
  createTimeStart: Timestamp | undefined;
  createTimeEnd: Timestamp | undefined;
}

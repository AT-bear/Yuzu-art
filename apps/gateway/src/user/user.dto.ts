import { User, UserStatus } from '@libs/common/protos/user/user';
import { Timestamp } from '@libs/common/protos/google/protobuf/timestamp';

export  class UserDto implements User{
  createTime: Timestamp | undefined;
  email: string;
  extra: { [p: string]: string };
  lastLoginTime: Timestamp | undefined;
  phone: string;
  status: UserStatus;
  userId: number;
  username: string;

}
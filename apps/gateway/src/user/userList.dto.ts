import {  UserStatus } from '@libs/common/protos/user/v1/user';
import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { Timestamp } from '@libs/common/protos/google/protobuf/timestamp';

export class PaginationDto {
  @ApiProperty({ description: '页码', example: 1 })
  @IsInt({ message: '页码必须是整数' })
  @Min(1, { message: '页码必须大于等于 1' })
  page: number;

  @ApiProperty({ description: '每页数量', example: 10 })
  @IsInt({ message: '每页数量必须是整数' })
  @Min(1, { message: '每页数量必须大于等于 1' })
  pageSize: number;
}
export class UserListDto {
  @ApiProperty({ description: '创建时间结束' })
  @IsOptional()
  createTimeEnd: Timestamp  | undefined;
  @ApiProperty({ description: '创建时间开始' })
  @IsOptional()
  createTimeStart: Timestamp  | undefined;
  @ApiProperty({ description: '分页参数', type: PaginationDto })
  @IsOptional()
  @ValidateNested()
  @Type(() => PaginationDto)
  pagination?: PaginationDto;
  @ApiProperty({ description: '用户状态',example:UserStatus.USER_STATUS_UNKNOWN })
  @IsOptional()
  @IsInt({ message: '用户状态必须是整数' })
  status: UserStatus;
  @ApiProperty({ description: '用户名模糊查询',example:'张三' })
  @IsOptional()
  @IsString({ message: '用户名模糊查询必须是字符串' })
  usernameLike: string;

}

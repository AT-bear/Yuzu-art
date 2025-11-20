import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsInt, ValidateNested, IsEnum, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';
import { PaginationRequestDto } from '../pagination/dto/pagination.dto';
import { UserStatus } from '../protos/user/v1/user';
import { Timestamp } from '../protos/google/protobuf/timestamp';
import { TimeUtils } from '../utils/time.utils';

export class GetUserListDto {
  @ApiProperty({
    description: '分页参数',
    type: PaginationRequestDto,
    example: { page: 1, pageSize: 10 }
  })
  @IsOptional()
  @ValidateNested()
  @Type(() => PaginationRequestDto)
  pagination?: PaginationRequestDto;

  @ApiProperty({
    description: '用户名模糊查询',
    example: '张三',
    required: false
  })
  @IsOptional()
  @IsString({ message: '用户名模糊查询必须是字符串' })
  usernameLike?: string;

  @ApiProperty({
    description: '用户状态',
    example: UserStatus.USER_STATUS_ACTIVE,
    required: false,
    enum: UserStatus
  })
  @IsOptional()
  @IsEnum(UserStatus, { message: '用户状态值无效' })
  status?: UserStatus;

  @ApiProperty({
    description: '创建时间开始 (ISO 8601 格式)',
    example: '2023-01-01T00:00:00Z',
    required: false
  })
  @IsOptional()
  @IsDateString({}, { message: '创建时间开始必须是有效的日期字符串' })
  createTimeStart?: string;

  @ApiProperty({
    description: '创建时间结束 (ISO 8601 格式)',
    example: '2023-12-31T23:59:59Z',
    required: false
  })
  @IsOptional()
  @IsDateString({}, { message: '创建时间结束必须是有效的日期字符串' })
  createTimeEnd?: string;

  /**
   * 转换为 gRPC 可用的 Timestamp 对象
   */
  toTimestamps(): void {
    if (this.createTimeStart) {
      this.createTimeStart = TimeUtils.normalizeDateString(this.createTimeStart);
    }
    if (this.createTimeEnd) {
      this.createTimeEnd = TimeUtils.normalizeDateString(this.createTimeEnd);
    }
  }

  /**
   * 获取 Timestamp 对象（用于 gRPC 请求）
   */
  getCreateTimeStartTimestamp(): Timestamp | undefined {
    if (!this.createTimeStart) return undefined;
    return TimeUtils.toTimestamp(new Date(this.createTimeStart));
  }

  getCreateTimeEndTimestamp(): Timestamp | undefined {
    if (!this.createTimeEnd) return undefined;
    return TimeUtils.toTimestamp(new Date(this.createTimeEnd));
  }
}
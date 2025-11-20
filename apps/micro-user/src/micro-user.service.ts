import { Injectable, OnModuleInit } from '@nestjs/common';
import { User } from '@libs/common/protos/user/v1/user';
import { Observable } from 'rxjs';
import { InjectRepository } from '@nestjs/typeorm';
import { MicroUserEntity } from './micro-user.entity';
import { Between, FindOptionsWhere, Like, Repository } from 'typeorm';
import {
  GetUserListRequest,
  GetUserListResponse,
  UpdateUserRequest,
  UserStatus,
} from '@libs/common/protos/user/v1/user';
import { CommonResponse } from '@libs/common/protos/common/v1/common';
import { ErrorCode } from '@libs/common/protos/common/v1/error';
import { PaginationResponse } from '@libs/common/protos/common/v1/pagination';
import { request } from 'express';
import { PaginationService } from '@libs/common/pagination/services/pagination.service';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

@Injectable()
export class MicroUserService {


  constructor(
    @InjectRepository(MicroUserEntity)
    private readonly userRepository: Repository<MicroUserEntity>,
    private readonly paginationService: PaginationService,
  ) {
  }

  /**
   * 转换实体为用户模型
   */
  private entityToProto(entity: MicroUserEntity): User {
    // 转换 createTime
    const createTime = entity.create_time
      ? {
        seconds: Math.floor(entity.create_time.getTime() / 1000),
        nanos: (entity.create_time.getTime() % 1000) * 1000000,
      }
      : { seconds: 0, nanos: 0 };

    // 转换 lastLoginTime（可能为 null）
    let lastLoginTime = null;
    if (entity.last_login_time) {
      lastLoginTime = {
        seconds: Math.floor(entity.last_login_time.getTime() / 1000),
        nanos: (entity.last_login_time.getTime() % 1000) * 1000000,
      };
    }

    // 确保 extra 字段不为 null
    const extra = entity.extra || {};

    // 构建并返回 Protobuf User 对象
    return {
      userId: entity.user_id,
      username: entity.username,
      phone: entity.phone || '', // 确保不为 undefined
      email: entity.email || '', // 确保不为 undefined
      status: entity.status,
      createTime,
      lastLoginTime,
      extra,
    };
  }

  /**
   * 构建查询条件
   */
  private buildWhereConditions(request: GetUserListRequest) {
    const where: any = {};

    if (request.usernameLike) {
      where.username = Like(`%${request.usernameLike}%`);
    }

    if (request.status && request.status !== UserStatus.USER_STATUS_UNKNOWN) {
      where.status = request.status;
    }

    if (request.createTimeStart && request.createTimeEnd) {
      where.createTime = Between(
        new Date(request.createTimeStart.seconds * 1000),
        new Date(request.createTimeEnd.seconds * 1000)
      );
    }

    return where;
  }

  /**
   * 获取用户列表
   */
  async list(request: GetUserListRequest): Promise<GetUserListResponse> {
    try {

      // 构建查询
      if (request.pagination) {
        const result = await this.paginationService.paginateWithConditions(
          this.userRepository,
          request.pagination,
          this.buildWhereConditions(request),
          { create_time: 'DESC' },
        );
        const commonResponse: CommonResponse = {
          code: ErrorCode.ERROR_CODE_SUCCESS,
          message: 'success',
          debug: `total: ${result.pagination.total}, totalPage: ${result.pagination.totalPage}`,
        };

        return {
          common: commonResponse,
          pagination: result.pagination,
          userList: result.data.map(entity => this.entityToProto(entity)),
        };
      }
    } catch (error) {
      const commonResponse: CommonResponse = {
        code: ErrorCode.ERROR_CODE_UNKNOWN,
        message: `Failed to get user list: ${error.message}`,
        debug: error.stack,
      };
      return {
        common: commonResponse,
        pagination: undefined,
        userList: [],
      };
    }

  }


}

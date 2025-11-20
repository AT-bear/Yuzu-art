import { Injectable } from '@nestjs/common';
import {
  Repository,
  FindOptionsWhere,
  FindManyOptions,
  Like,
  Between,
  In,
  IsNull,
  MoreThan,
  LessThan,
  ObjectLiteral, FindOptionsOrder,
} from 'typeorm';
// 直接导入 protobuf 生成的类型
import { PaginationRequest, PaginationResponse } from '@libs/common/protos/common/v1/pagination';
import { PaginatedResult } from '../interfaces/paginated-result.interface';
export interface BaseEntity {
  id: number;
  [key: string]: any;
}
@Injectable()
export class PaginationService {
  /**
   * 通用分页查询方法 - 直接使用 Protobuf 类型
   */
  async paginate<T extends ObjectLiteral>(
    repository: Repository<T>,
    pagination: PaginationRequest,
    options: FindManyOptions<T> = {},
  ): Promise<PaginatedResult<T>> {
    const page = pagination.page || 1;
    const pageSize = pagination.pageSize || 10;
    const skip = (page - 1) * pageSize;

    const [data, total] = await repository.findAndCount({
      ...options,
      skip,
      take: pageSize,
    });

    const paginationResponse: PaginationResponse = {
      page,
      pageSize,
      total,
      totalPage: Math.ceil(total / pageSize),
    }

    return {
      data,
      pagination: paginationResponse,
    };
  }

  /**
   * 带条件的分页查询
   */
  async paginateWithConditions<T extends ObjectLiteral>(
    repository: Repository<T>,
    pagination: PaginationRequest,
    where?: FindOptionsWhere<T> | FindOptionsWhere<T>[],
    order?: FindOptionsOrder<T> | undefined,
  ): Promise<PaginatedResult<T>> {
    return this.paginate(repository, pagination, {
      where,
      order,
    });
  }

  // buildWhereConditions 方法保持不变...
  buildWhereConditions<T>(filters: Record<string, any>): FindOptionsWhere<T> {
    // 实现逻辑保持不变
    const where: FindOptionsWhere<T> = {};
    // ... 条件构建逻辑
    return where;
  }
}
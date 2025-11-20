import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { PaginationRequest } from '@libs/common/protos/common/v1/pagination';

export const Pagination = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): PaginationRequest => {
    const request = ctx.switchToHttp().getRequest();
    const query = request.query;

    const pagination: PaginationRequest = {
      page: query.page ? parseInt(query.page, 10) : 1,
      pageSize: query.pageSize ? parseInt(query.pageSize, 10) : 10,
    };

    return pagination;
  },
);
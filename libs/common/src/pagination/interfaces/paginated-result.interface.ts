import { PaginationResponse } from '@libs/common/protos/common/v1/pagination';


export interface PaginatedResult<T> {
  data: T[];
  pagination: PaginationResponse;
  metadata?: Record<string, any>;
}
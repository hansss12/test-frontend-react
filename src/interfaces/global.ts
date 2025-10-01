export interface PaginationI {
  page: string;
  limit: string;
}
export interface ApiResponseBase {
  success: boolean;
  message: string;
  response_code: number;
}

export interface ApiResponse<T> extends ApiResponseBase {
  data: T;
}

export interface ReactSelectDataI {
  label: string;
  value: string;
}

export interface PaginatedResponse<T> {
  content: T[];
  pageable: Pageable;
  last: boolean;
  totalPages: number;
  totalElements: number;
  first: boolean;
  size: number;
  number: number;
  sort: Sort;
  numberOfElements: number;
  empty: boolean;
}

export interface Pageable {
  pageNumber: number;
  pageSize: number;
  sort: Sort;
  offset: number;
  paged: boolean;
  unpaged: boolean;
}

export interface Sort {
  sorted: boolean;
  empty: boolean;
  unsorted: boolean;
}

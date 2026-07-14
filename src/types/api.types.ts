export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginationConfig {
  page: number;
  pageSize: number;
  total: number;
}

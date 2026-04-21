export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  timestamp: Date;
}

export interface PaginatedResponse<T> extends ApiResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface MetaResponse {
  success: boolean;
  message: string;
  devMessage?: string;
}
export interface APIResponse<T> {
  meta?: MetaResponse;
  body?: {
    currentPage?: number;
    total?: number;
    pageCount?: number;
    rowPerPage?: number;
    otp?: string;
    data: T;
  };
}

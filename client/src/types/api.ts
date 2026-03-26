// Cấu trúc tương ứng với class ApiResponse của BE
export interface IApiResponse<T = any> {
  statusCode: number;
  data: T;
  message: string;
  success: boolean;
}

// Cấu trúc tương ứng với class ApiError của BE
export interface IApiError {
  statusCode: number;
  data: null;
  message: string;
  success: boolean;
  errors: any[];
}
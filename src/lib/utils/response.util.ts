/**
 * Response utility functions for consistent API responses
 */

export interface SuccessResponse<T = any> {
  success: true;
  data: T;
  message?: string;
  meta?: any;
}

export interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    statusCode: number;
    details?: any;
  };
}

/**
 * Create a success response
 */
export function successResponse<T>(
  data: T,
  message?: string,
  meta?: any
): SuccessResponse<T> {
  return {
    success: true,
    data,
    ...(message && { message }),
    ...(meta && { meta }),
  };
}

/**
 * Create an error response
 */
export function errorResponse(
  message: string,
  code: string,
  statusCode: number,
  details?: any
): ErrorResponse {
  return {
    success: false,
    error: {
      code,
      message,
      statusCode,
      ...(details && { details }),
    },
  };
}

/**
 * Create a paginated response
 */
export function paginatedResponse<T>(
  data: T[],
  page: number,
  limit: number,
  total: number,
  message?: string
): SuccessResponse<T[]> {
  const totalPages = Math.ceil(total / limit);

  return {
    success: true,
    data,
    ...(message && { message }),
    meta: {
      page,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    },
  };
}

/**
 * Global type definitions
 */

import type { User } from '@prisma/client';

/**
 * JWT Payload interface
 */
export interface JWTPayload {
  id: string;
  email: string;
  role: string;
}

/**
 * User without sensitive data
 */
export type SafeUser = Omit<User, 'password'>;

/**
 * Auth context for routes
 */
export interface AuthContext {
  user: JWTPayload;
}

/**
 * Pagination query parameters
 */
export interface PaginationQuery {
  page?: number;
  limit?: number;
}

/**
 * Sort parameters
 */
export interface SortParams {
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

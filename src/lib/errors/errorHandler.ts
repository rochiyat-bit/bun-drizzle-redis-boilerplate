import { AppError } from './AppError';
import { env } from '../../config/env';

/**
 * Global error handler for Elysia
 * Handles all errors and formats them consistently
 */
export function errorHandler({ code, error, set }: any) {
  // Handle custom AppError
  if (error instanceof AppError) {
    set.status = error.statusCode;
    return error.toJSON();
  }

  // Handle Prisma errors
  if (error.code && error.code.startsWith('P')) {
    return handlePrismaError(error, set);
  }

  // Handle validation errors from Elysia
  if (code === 'VALIDATION') {
    set.status = 400;
    return {
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        statusCode: 400,
        details: error.all || error.message,
      },
    };
  }

  // Handle not found
  if (code === 'NOT_FOUND') {
    set.status = 404;
    return {
      success: false,
      error: {
        code: 'NOT_FOUND',
        message: 'Route not found',
        statusCode: 404,
      },
    };
  }

  // Handle unknown errors
  console.error('❌ Unhandled error:', error);

  set.status = 500;
  return {
    success: false,
    error: {
      code: 'INTERNAL_ERROR',
      message: env.NODE_ENV === 'production'
        ? 'Internal server error'
        : error.message || 'Something went wrong',
      statusCode: 500,
      ...(env.NODE_ENV !== 'production' && { stack: error.stack }),
    },
  };
}

/**
 * Handle Prisma-specific errors
 */
function handlePrismaError(error: any, set: any) {
  const { code, meta } = error;

  switch (code) {
    case 'P2002': // Unique constraint violation
      set.status = 409;
      return {
        success: false,
        error: {
          code: 'CONFLICT',
          message: `A record with this ${meta?.target?.[0] || 'field'} already exists`,
          statusCode: 409,
          details: meta,
        },
      };

    case 'P2025': // Record not found
      set.status = 404;
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Record not found',
          statusCode: 404,
        },
      };

    case 'P2003': // Foreign key constraint violation
      set.status = 400;
      return {
        success: false,
        error: {
          code: 'INVALID_REFERENCE',
          message: 'Invalid reference to related record',
          statusCode: 400,
          details: meta,
        },
      };

    case 'P2014': // Invalid ID
      set.status = 400;
      return {
        success: false,
        error: {
          code: 'INVALID_ID',
          message: 'Invalid ID provided',
          statusCode: 400,
        },
      };

    default:
      set.status = 500;
      return {
        success: false,
        error: {
          code: 'DATABASE_ERROR',
          message: env.NODE_ENV === 'production'
            ? 'Database error occurred'
            : error.message,
          statusCode: 500,
        },
      };
  }
}

import { Elysia } from 'elysia';
import { jwt } from '@elysiajs/jwt';
import { bearer } from '@elysiajs/bearer';
import { env } from '../../config/env';
import { UnauthorizedError } from '../errors/AppError';
import type { JWTPayload } from '../../types';

/**
 * Authentication middleware
 * Validates JWT token and attaches user to request context
 */
export const authMiddleware = new Elysia({ name: 'auth' })
  .use(
    jwt({
      name: 'jwt',
      secret: env.JWT_SECRET,
      exp: env.JWT_EXPIRES_IN,
    })
  )
  .use(bearer())
  .derive(async ({ bearer, jwt }) => {
    if (!bearer) {
      throw new UnauthorizedError('No token provided');
    }

    const payload = await jwt.verify(bearer);

    if (!payload) {
      throw new UnauthorizedError('Invalid or expired token');
    }

    return {
      user: payload as JWTPayload,
    };
  });

/**
 * Role-based authorization middleware
 */
export const authorize = (...roles: string[]) => {
  return new Elysia({ name: 'authorize' }).derive(({ user }: any) => {
    if (!user) {
      throw new UnauthorizedError('Authentication required');
    }

    if (roles.length > 0 && !roles.includes(user.role)) {
      throw new UnauthorizedError('Insufficient permissions');
    }

    return {};
  });
};

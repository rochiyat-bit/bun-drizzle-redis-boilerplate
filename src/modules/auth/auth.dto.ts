import { t } from 'elysia';

/**
 * Auth DTOs using Elysia's built-in TypeBox validation
 */

export const registerDto = t.Object({
  email: t.String({
    format: 'email',
    error: 'Invalid email format',
  }),
  password: t.String({
    minLength: 8,
    maxLength: 100,
    error: 'Password must be between 8 and 100 characters',
  }),
  name: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 100,
    })
  ),
});

export const loginDto = t.Object({
  email: t.String({
    format: 'email',
    error: 'Invalid email format',
  }),
  password: t.String({
    minLength: 1,
    error: 'Password is required',
  }),
});

export const refreshTokenDto = t.Object({
  refreshToken: t.String({
    minLength: 1,
    error: 'Refresh token is required',
  }),
});

// Type inference from DTOs
export type RegisterInput = typeof registerDto.static;
export type LoginInput = typeof loginDto.static;
export type RefreshTokenInput = typeof refreshTokenDto.static;

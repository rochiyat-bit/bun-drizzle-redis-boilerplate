import { t } from 'elysia';

/**
 * Users DTOs using Elysia's built-in TypeBox validation
 */

export const updateUserDto = t.Object({
  name: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 100,
    })
  ),
  email: t.Optional(
    t.String({
      format: 'email',
    })
  ),
});

export const changePasswordDto = t.Object({
  currentPassword: t.String({
    minLength: 1,
    error: 'Current password is required',
  }),
  newPassword: t.String({
    minLength: 8,
    maxLength: 100,
    error: 'New password must be between 8 and 100 characters',
  }),
});

export const getUsersQueryDto = t.Object({
  page: t.Optional(t.Numeric({ minimum: 1, default: 1 })),
  limit: t.Optional(t.Numeric({ minimum: 1, maximum: 100, default: 10 })),
  role: t.Optional(t.Union([t.Literal('USER'), t.Literal('ADMIN')])),
  search: t.Optional(t.String()),
  sortBy: t.Optional(
    t.Union([
      t.Literal('createdAt'),
      t.Literal('updatedAt'),
      t.Literal('name'),
      t.Literal('email'),
    ])
  ),
  sortOrder: t.Optional(t.Union([t.Literal('asc'), t.Literal('desc')])),
});

export const userParamsDto = t.Object({
  id: t.String({
    minLength: 1,
    error: 'User ID is required',
  }),
});

// Type inference
export type UpdateUserInput = typeof updateUserDto.static;
export type ChangePasswordInput = typeof changePasswordDto.static;
export type GetUsersQuery = typeof getUsersQueryDto.static;
export type UserParams = typeof userParamsDto.static;

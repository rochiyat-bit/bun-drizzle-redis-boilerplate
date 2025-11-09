import { Elysia } from 'elysia';
import { usersController } from './users.controller';
import {
  updateUserDto,
  changePasswordDto,
  getUsersQueryDto,
  userParamsDto,
} from './users.dto';
import { authMiddleware, authorize } from '../../lib/middlewares/auth.middleware';

/**
 * Users routes
 */
export const usersRoutes = new Elysia({ prefix: '/users' })
  .use(authMiddleware)
  .get('/', ({ query }) => usersController.getAll(query), {
    query: getUsersQueryDto,
    beforeHandle: authorize('ADMIN'),
    detail: {
      tags: ['Users'],
      summary: 'Get all users (Admin only)',
      description: 'Get all users with pagination, filtering, and sorting',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/:id', ({ params }) => usersController.getById(params.id), {
    params: userParamsDto,
    detail: {
      tags: ['Users'],
      summary: 'Get user by ID',
      description: 'Get a specific user by ID',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/:id/stats', ({ params, user }) => usersController.getStats(params.id, user), {
    params: userParamsDto,
    detail: {
      tags: ['Users'],
      summary: 'Get user statistics',
      description: 'Get statistics about user todos',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/:id', ({ params, body, user }) => usersController.update(params.id, body, user), {
    params: userParamsDto,
    body: updateUserDto,
    detail: {
      tags: ['Users'],
      summary: 'Update user',
      description: 'Update user profile',
      security: [{ bearerAuth: [] }],
    },
  })
  .post(
    '/:id/change-password',
    ({ params, body, user }) => usersController.changePassword(params.id, body, user),
    {
      params: userParamsDto,
      body: changePasswordDto,
      detail: {
        tags: ['Users'],
        summary: 'Change password',
        description: 'Change user password',
        security: [{ bearerAuth: [] }],
      },
    }
  )
  .delete('/:id', ({ params, user }) => usersController.delete(params.id, user), {
    params: userParamsDto,
    detail: {
      tags: ['Users'],
      summary: 'Delete user',
      description: 'Soft delete a user',
      security: [{ bearerAuth: [] }],
    },
  });

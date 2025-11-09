import { Elysia } from 'elysia';
import { authController } from './auth.controller';
import { registerDto, loginDto } from './auth.dto';
import { authMiddleware } from '../../lib/middlewares/auth.middleware';

/**
 * Auth routes
 */
export const authRoutes = new Elysia({ prefix: '/auth' })
  .post('/register', ({ body, jwt }) => authController.register(body, jwt), {
    body: registerDto,
    detail: {
      tags: ['Auth'],
      summary: 'Register new user',
      description: 'Create a new user account',
    },
  })
  .post('/login', ({ body, jwt }) => authController.login(body, jwt), {
    body: loginDto,
    detail: {
      tags: ['Auth'],
      summary: 'Login user',
      description: 'Authenticate user and return access token',
    },
  })
  .use(authMiddleware)
  .get('/me', ({ user }) => authController.me(user.id), {
    detail: {
      tags: ['Auth'],
      summary: 'Get current user',
      description: 'Get authenticated user profile',
      security: [{ bearerAuth: [] }],
    },
  });

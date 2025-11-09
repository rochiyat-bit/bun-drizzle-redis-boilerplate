import { Elysia } from 'elysia';
import { swagger } from '@elysiajs/swagger';
import { cors } from '@elysiajs/cors';
import { jwt } from '@elysiajs/jwt';
import { bearer } from '@elysiajs/bearer';

import { authRoutes } from './modules/auth/auth.routes';
import { todosRoutes } from './modules/todos/todos.routes';
import { usersRoutes } from './modules/users/users.routes';
import { errorHandler } from './lib/errors/errorHandler';
import { env } from './config/env';

/**
 * Main Elysia app instance
 */
export const app = new Elysia()
  // Swagger documentation
  .use(
    swagger({
      documentation: {
        info: {
          title: 'Bun Elysia API Documentation',
          version: '1.0.0',
          description: `
# Modern API with Bun and Elysia

A production-ready REST API boilerplate built with bleeding-edge technologies:

- ⚡ **Bun** - Ultra-fast JavaScript runtime
- 🚀 **Elysia** - Type-safe framework for Bun
- 🗄️ **PostgreSQL** - Robust relational database
- 🔧 **Prisma** - Type-safe ORM
- 🔐 **JWT** - Secure authentication
- 📦 **Redis** - High-performance caching
- 🐳 **Docker** - Containerized deployment

## Features

- ✅ Type-safe validation with Elysia.t (TypeBox)
- ✅ JWT authentication & authorization
- ✅ Role-based access control
- ✅ Pagination & filtering
- ✅ Redis caching
- ✅ Soft delete support
- ✅ Auto-generated API docs
- ✅ Production-ready error handling
          `,
        },
        tags: [
          { name: 'Auth', description: 'Authentication endpoints' },
          { name: 'Todos', description: 'Todo management endpoints' },
          { name: 'Users', description: 'User management endpoints' },
        ],
        components: {
          securitySchemes: {
            bearerAuth: {
              type: 'http',
              scheme: 'bearer',
              bearerFormat: 'JWT',
              description: 'Enter your JWT token',
            },
          },
        },
      },
      path: '/swagger',
      exclude: ['/swagger', '/swagger/json'],
    })
  )
  // CORS configuration
  .use(
    cors({
      origin: env.CORS_ORIGIN,
      credentials: true,
    })
  )
  // JWT plugin
  .use(
    jwt({
      name: 'jwt',
      secret: env.JWT_SECRET,
      exp: env.JWT_EXPIRES_IN,
    })
  )
  // Bearer token plugin
  .use(bearer())
  // Global error handler
  .onError(errorHandler)
  // Health check endpoint
  .get('/health', () => ({
    success: true,
    data: {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      runtime: 'bun',
      version: Bun.version,
      environment: env.NODE_ENV,
    },
  }), {
    detail: {
      tags: ['Health'],
      summary: 'Health check',
      description: 'Check if the API is running',
    },
  })
  // API routes group
  .group('/api/v1', (app) =>
    app.use(authRoutes).use(todosRoutes).use(usersRoutes)
  )
  // 404 handler
  .get('*', () => ({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: 'Route not found',
      statusCode: 404,
    },
  }));

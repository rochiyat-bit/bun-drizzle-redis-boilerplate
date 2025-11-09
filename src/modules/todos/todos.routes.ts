import { Elysia } from 'elysia';
import { todosController } from './todos.controller';
import {
  createTodoDto,
  updateTodoDto,
  getTodosQueryDto,
  todoParamsDto,
} from './todos.dto';
import { authMiddleware } from '../../lib/middlewares/auth.middleware';

/**
 * Todos routes
 */
export const todosRoutes = new Elysia({ prefix: '/todos' })
  .use(authMiddleware)
  .get('/', ({ query, user }) => todosController.getAll(query, user), {
    query: getTodosQueryDto,
    detail: {
      tags: ['Todos'],
      summary: 'Get all todos',
      description: 'Get all todos with pagination, filtering, and sorting',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/stats', ({ user }) => todosController.getStats(user), {
    detail: {
      tags: ['Todos'],
      summary: 'Get todo statistics',
      description: 'Get statistics about user todos',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/:id', ({ params, user }) => todosController.getById(params.id, user), {
    params: todoParamsDto,
    detail: {
      tags: ['Todos'],
      summary: 'Get todo by ID',
      description: 'Get a specific todo by ID',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/', ({ body, user }) => todosController.create(body, user), {
    body: createTodoDto,
    detail: {
      tags: ['Todos'],
      summary: 'Create new todo',
      description: 'Create a new todo item',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/:id', ({ params, body, user }) => todosController.update(params.id, body, user), {
    params: todoParamsDto,
    body: updateTodoDto,
    detail: {
      tags: ['Todos'],
      summary: 'Update todo',
      description: 'Update an existing todo',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/:id', ({ params, user }) => todosController.delete(params.id, user), {
    params: todoParamsDto,
    detail: {
      tags: ['Todos'],
      summary: 'Delete todo',
      description: 'Soft delete a todo',
      security: [{ bearerAuth: [] }],
    },
  });

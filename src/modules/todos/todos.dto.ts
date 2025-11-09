import { t } from 'elysia';

/**
 * Todos DTOs using Elysia's built-in TypeBox validation
 */

export const createTodoDto = t.Object({
  title: t.String({
    minLength: 1,
    maxLength: 255,
    error: 'Title must be between 1 and 255 characters',
  }),
  description: t.Optional(t.String()),
  priority: t.Optional(
    t.Union([t.Literal('LOW'), t.Literal('MEDIUM'), t.Literal('HIGH')], {
      default: 'MEDIUM',
    })
  ),
  dueDate: t.Optional(t.String({ format: 'date-time' })),
  tags: t.Optional(t.Array(t.String())),
});

export const updateTodoDto = t.Object({
  title: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
    })
  ),
  description: t.Optional(t.String()),
  completed: t.Optional(t.Boolean()),
  priority: t.Optional(
    t.Union([t.Literal('LOW'), t.Literal('MEDIUM'), t.Literal('HIGH')])
  ),
  dueDate: t.Optional(t.String({ format: 'date-time' })),
  tags: t.Optional(t.Array(t.String())),
});

export const getTodosQueryDto = t.Object({
  page: t.Optional(t.Numeric({ minimum: 1, default: 1 })),
  limit: t.Optional(t.Numeric({ minimum: 1, maximum: 100, default: 10 })),
  completed: t.Optional(t.Boolean()),
  priority: t.Optional(
    t.Union([t.Literal('LOW'), t.Literal('MEDIUM'), t.Literal('HIGH')])
  ),
  search: t.Optional(t.String()),
  sortBy: t.Optional(
    t.Union([
      t.Literal('createdAt'),
      t.Literal('updatedAt'),
      t.Literal('title'),
      t.Literal('dueDate'),
      t.Literal('priority'),
    ])
  ),
  sortOrder: t.Optional(t.Union([t.Literal('asc'), t.Literal('desc')])),
});

export const todoParamsDto = t.Object({
  id: t.String({
    minLength: 1,
    error: 'Todo ID is required',
  }),
});

// Type inference
export type CreateTodoInput = typeof createTodoDto.static;
export type UpdateTodoInput = typeof updateTodoDto.static;
export type GetTodosQuery = typeof getTodosQueryDto.static;
export type TodoParams = typeof todoParamsDto.static;

import { todosService } from './todos.service';
import type { CreateTodoInput, UpdateTodoInput, GetTodosQuery } from './todos.dto';
import { successResponse, paginatedResponse } from '../../lib/utils/response.util';
import type { JWTPayload } from '../../types';

export const todosController = {
  /**
   * Get all todos
   */
  async getAll(query: GetTodosQuery, user: JWTPayload) {
    const result = await todosService.findAll(user.id, query);
    return paginatedResponse(
      result.data,
      result.meta.page,
      result.meta.limit,
      result.meta.total
    );
  },

  /**
   * Get todo by ID
   */
  async getById(id: string, user: JWTPayload) {
    const todo = await todosService.findById(id, user.id);
    return successResponse(todo);
  },

  /**
   * Create new todo
   */
  async create(data: CreateTodoInput, user: JWTPayload) {
    const todo = await todosService.create(data, user.id);
    return successResponse(todo, 'Todo created successfully');
  },

  /**
   * Update todo
   */
  async update(id: string, data: UpdateTodoInput, user: JWTPayload) {
    const todo = await todosService.update(id, data, user.id);
    return successResponse(todo, 'Todo updated successfully');
  },

  /**
   * Delete todo (soft delete)
   */
  async delete(id: string, user: JWTPayload) {
    await todosService.softDelete(id, user.id);
    return successResponse(null, 'Todo deleted successfully');
  },

  /**
   * Get todo statistics
   */
  async getStats(user: JWTPayload) {
    const stats = await todosService.getStats(user.id);
    return successResponse(stats);
  },
};

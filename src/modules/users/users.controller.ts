import { usersService } from './users.service';
import type {
  UpdateUserInput,
  ChangePasswordInput,
  GetUsersQuery,
} from './users.dto';
import { successResponse, paginatedResponse } from '../../lib/utils/response.util';
import type { JWTPayload } from '../../types';

export const usersController = {
  /**
   * Get all users (admin only)
   */
  async getAll(query: GetUsersQuery) {
    const result = await usersService.findAll(query);
    return paginatedResponse(
      result.data,
      result.meta.page,
      result.meta.limit,
      result.meta.total
    );
  },

  /**
   * Get user by ID
   */
  async getById(id: string) {
    const user = await usersService.findById(id);
    return successResponse(user);
  },

  /**
   * Update user profile
   */
  async update(id: string, data: UpdateUserInput, currentUser: JWTPayload) {
    // Users can only update their own profile unless they're admin
    if (currentUser.id !== id && currentUser.role !== 'ADMIN') {
      throw new Error('Forbidden');
    }

    const user = await usersService.update(id, data);
    return successResponse(user, 'User updated successfully');
  },

  /**
   * Change password
   */
  async changePassword(id: string, data: ChangePasswordInput, currentUser: JWTPayload) {
    // Users can only change their own password
    if (currentUser.id !== id) {
      throw new Error('Forbidden');
    }

    const result = await usersService.changePassword(id, data);
    return successResponse(null, result.message);
  },

  /**
   * Delete user (soft delete)
   */
  async delete(id: string, currentUser: JWTPayload) {
    // Users can delete their own account, admins can delete any account
    if (currentUser.id !== id && currentUser.role !== 'ADMIN') {
      throw new Error('Forbidden');
    }

    await usersService.softDelete(id);
    return successResponse(null, 'User deleted successfully');
  },

  /**
   * Get user statistics
   */
  async getStats(id: string, currentUser: JWTPayload) {
    // Users can only view their own stats unless they're admin
    if (currentUser.id !== id && currentUser.role !== 'ADMIN') {
      throw new Error('Forbidden');
    }

    const stats = await usersService.getStats(id);
    return successResponse(stats);
  },
};

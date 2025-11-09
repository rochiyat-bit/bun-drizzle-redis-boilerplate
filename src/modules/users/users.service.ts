import { prisma } from '../../config/database';
import { getPaginationValues, calculatePagination } from '../../lib/utils/pagination.util';
import { hashPassword, verifyPassword } from '../../lib/utils/hash.util';
import {
  NotFoundError,
  UnauthorizedError,
  ConflictError,
} from '../../lib/errors/AppError';
import type { UpdateUserInput, ChangePasswordInput, GetUsersQuery } from './users.dto';
import type { SafeUser } from '../../types';
import type { Prisma } from '@prisma/client';

export const usersService = {
  /**
   * Get all users (admin only)
   */
  async findAll(query: GetUsersQuery) {
    const { role, search, sortBy = 'createdAt', sortOrder = 'desc' } = query;

    const { page, limit, skip, take } = getPaginationValues({
      page: query.page,
      limit: query.limit,
    });

    // Build where clause
    const where: Prisma.UserWhereInput = {
      deletedAt: null,
    };

    if (role) {
      where.role = role;
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }

    // Execute queries in parallel
    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take,
        orderBy: { [sortBy]: sortOrder },
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          createdAt: true,
          updatedAt: true,
          deletedAt: true,
          _count: {
            select: {
              todos: true,
            },
          },
        },
      }),
      prisma.user.count({ where }),
    ]);

    const meta = calculatePagination(page, limit, total);

    return { data: users, meta };
  },

  /**
   * Get user by ID
   */
  async findById(id: string): Promise<SafeUser> {
    const user = await prisma.user.findUnique({
      where: { id, deletedAt: null },
    });

    if (!user) {
      throw new NotFoundError('User not found');
    }

    const { password, ...safeUser } = user;
    return safeUser;
  },

  /**
   * Update user
   */
  async update(id: string, data: UpdateUserInput): Promise<SafeUser> {
    // Check if user exists
    await this.findById(id);

    // If email is being updated, check if it's already taken
    if (data.email) {
      const existingUser = await prisma.user.findFirst({
        where: {
          email: data.email,
          NOT: { id },
        },
      });

      if (existingUser) {
        throw new ConflictError('Email already in use');
      }
    }

    const user = await prisma.user.update({
      where: { id },
      data,
    });

    const { password, ...safeUser } = user;
    return safeUser;
  },

  /**
   * Change password
   */
  async changePassword(
    id: string,
    data: ChangePasswordInput
  ): Promise<{ message: string }> {
    // Get user with password
    const user = await prisma.user.findUnique({
      where: { id, deletedAt: null },
    });

    if (!user) {
      throw new NotFoundError('User not found');
    }

    // Verify current password
    const isPasswordValid = await verifyPassword(
      data.currentPassword,
      user.password
    );

    if (!isPasswordValid) {
      throw new UnauthorizedError('Current password is incorrect');
    }

    // Hash new password
    const hashedPassword = await hashPassword(data.newPassword);

    // Update password
    await prisma.user.update({
      where: { id },
      data: { password: hashedPassword },
    });

    return { message: 'Password changed successfully' };
  },

  /**
   * Soft delete user
   */
  async softDelete(id: string): Promise<void> {
    // Check if user exists
    await this.findById(id);

    await prisma.user.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  },

  /**
   * Get user statistics
   */
  async getStats(id: string) {
    const user = await prisma.user.findUnique({
      where: { id, deletedAt: null },
      include: {
        _count: {
          select: {
            todos: {
              where: { deletedAt: null },
            },
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundError('User not found');
    }

    const [completedTodos, pendingTodos] = await Promise.all([
      prisma.todo.count({
        where: { userId: id, deletedAt: null, completed: true },
      }),
      prisma.todo.count({
        where: { userId: id, deletedAt: null, completed: false },
      }),
    ]);

    return {
      totalTodos: user._count.todos,
      completedTodos,
      pendingTodos,
      completionRate:
        user._count.todos > 0
          ? Math.round((completedTodos / user._count.todos) * 100)
          : 0,
    };
  },
};

import { prisma } from '../../config/database';
import { getPaginationValues, calculatePagination } from '../../lib/utils/pagination.util';
import { NotFoundError } from '../../lib/errors/AppError';
import type { CreateTodoInput, UpdateTodoInput, GetTodosQuery } from './todos.dto';
import type { Prisma } from '@prisma/client';

export const todosService = {
  /**
   * Get all todos with filters and pagination
   */
  async findAll(userId: string, query: GetTodosQuery) {
    const {
      completed,
      priority,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = query;

    const { page, limit, skip, take } = getPaginationValues({
      page: query.page,
      limit: query.limit,
    });

    // Build where clause
    const where: Prisma.TodoWhereInput = {
      userId,
      deletedAt: null,
    };

    if (completed !== undefined) {
      where.completed = completed;
    }

    if (priority) {
      where.priority = priority;
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    // Execute queries in parallel
    const [data, total] = await Promise.all([
      prisma.todo.findMany({
        where,
        skip,
        take,
        orderBy: { [sortBy]: sortOrder },
        include: {
          tags: {
            select: {
              id: true,
              name: true,
              color: true,
            },
          },
        },
      }),
      prisma.todo.count({ where }),
    ]);

    const meta = calculatePagination(page, limit, total);

    return { data, meta };
  },

  /**
   * Get todo by ID
   */
  async findById(id: string, userId: string) {
    const todo = await prisma.todo.findFirst({
      where: {
        id,
        userId,
        deletedAt: null,
      },
      include: {
        tags: {
          select: {
            id: true,
            name: true,
            color: true,
          },
        },
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!todo) {
      throw new NotFoundError('Todo not found');
    }

    return todo;
  },

  /**
   * Create new todo
   */
  async create(data: CreateTodoInput, userId: string) {
    const { tags, ...todoData } = data;

    const todo = await prisma.todo.create({
      data: {
        ...todoData,
        dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
        userId,
        tags: tags
          ? {
              connectOrCreate: tags.map((name) => ({
                where: { name },
                create: { name },
              })),
            }
          : undefined,
      },
      include: {
        tags: {
          select: {
            id: true,
            name: true,
            color: true,
          },
        },
      },
    });

    return todo;
  },

  /**
   * Update todo
   */
  async update(id: string, data: UpdateTodoInput, userId: string) {
    // Check if todo exists and belongs to user
    await this.findById(id, userId);

    const { tags, ...todoData } = data;

    const todo = await prisma.todo.update({
      where: { id },
      data: {
        ...todoData,
        dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
        tags: tags
          ? {
              set: [],
              connectOrCreate: tags.map((name) => ({
                where: { name },
                create: { name },
              })),
            }
          : undefined,
      },
      include: {
        tags: {
          select: {
            id: true,
            name: true,
            color: true,
          },
        },
      },
    });

    return todo;
  },

  /**
   * Soft delete todo
   */
  async softDelete(id: string, userId: string) {
    // Check if todo exists and belongs to user
    await this.findById(id, userId);

    await prisma.todo.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  },

  /**
   * Hard delete todo (permanent)
   */
  async hardDelete(id: string, userId: string) {
    // Check if todo exists and belongs to user
    await this.findById(id, userId);

    await prisma.todo.delete({
      where: { id },
    });
  },

  /**
   * Get todo statistics for user
   */
  async getStats(userId: string) {
    const [total, completed, pending, byPriority] = await Promise.all([
      prisma.todo.count({
        where: { userId, deletedAt: null },
      }),
      prisma.todo.count({
        where: { userId, deletedAt: null, completed: true },
      }),
      prisma.todo.count({
        where: { userId, deletedAt: null, completed: false },
      }),
      prisma.todo.groupBy({
        by: ['priority'],
        where: { userId, deletedAt: null },
        _count: true,
      }),
    ]);

    return {
      total,
      completed,
      pending,
      byPriority: byPriority.reduce(
        (acc, item) => {
          acc[item.priority.toLowerCase()] = item._count;
          return acc;
        },
        {} as Record<string, number>
      ),
    };
  },
};

import { prisma } from '../../config/database';
import { hashPassword, verifyPassword } from '../../lib/utils/hash.util';
import { ConflictError, UnauthorizedError } from '../../lib/errors/AppError';
import type { RegisterInput, LoginInput } from './auth.dto';
import type { SafeUser } from '../../types';

export const authService = {
  /**
   * Register a new user
   */
  async register(data: RegisterInput): Promise<SafeUser> {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new ConflictError('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await hashPassword(data.password);

    // Create user
    const user = await prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        name: data.name,
      },
    });

    // Remove password from response
    const { password, ...safeUser } = user;
    return safeUser;
  },

  /**
   * Login user
   */
  async login(data: LoginInput): Promise<SafeUser> {
    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    // Check if user is soft deleted
    if (user.deletedAt) {
      throw new UnauthorizedError('Account has been deactivated');
    }

    // Verify password
    const isPasswordValid = await verifyPassword(data.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid email or password');
    }

    // Remove password from response
    const { password, ...safeUser } = user;
    return safeUser;
  },

  /**
   * Get user by ID
   */
  async getUserById(id: string): Promise<SafeUser | null> {
    const user = await prisma.user.findUnique({
      where: { id, deletedAt: null },
    });

    if (!user) return null;

    const { password, ...safeUser } = user;
    return safeUser;
  },

  /**
   * Get user by email
   */
  async getUserByEmail(email: string): Promise<SafeUser | null> {
    const user = await prisma.user.findUnique({
      where: { email, deletedAt: null },
    });

    if (!user) return null;

    const { password, ...safeUser } = user;
    return safeUser;
  },
};

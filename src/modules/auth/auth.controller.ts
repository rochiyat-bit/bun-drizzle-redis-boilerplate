import { authService } from './auth.service';
import type { RegisterInput, LoginInput } from './auth.dto';
import { successResponse } from '../../lib/utils/response.util';
import type { JWTPayload } from '../../types';

export const authController = {
  /**
   * Register a new user
   */
  async register(data: RegisterInput, jwt: any) {
    const user = await authService.register(data);

    // Generate JWT tokens
    const payload: JWTPayload = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = await jwt.sign(payload);

    return successResponse(
      {
        user,
        accessToken,
      },
      'User registered successfully'
    );
  },

  /**
   * Login user
   */
  async login(data: LoginInput, jwt: any) {
    const user = await authService.login(data);

    // Generate JWT tokens
    const payload: JWTPayload = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = await jwt.sign(payload);

    return successResponse(
      {
        user,
        accessToken,
      },
      'Login successful'
    );
  },

  /**
   * Get current user profile
   */
  async me(userId: string) {
    const user = await authService.getUserById(userId);

    return successResponse(user, 'User profile retrieved successfully');
  },
};

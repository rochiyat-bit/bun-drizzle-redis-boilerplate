import { describe, test, expect, beforeAll } from 'bun:test';
import { app } from '../../src/app';

describe('Auth API Integration Tests', () => {
  const testUser = {
    email: `test-${Date.now()}@example.com`,
    password: 'Test123!@#',
    name: 'Test User',
  };

  let accessToken: string;

  describe('POST /api/v1/auth/register', () => {
    test('should register a new user successfully', async () => {
      const response = await app.handle(
        new Request('http://localhost/api/v1/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(testUser),
        })
      );

      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.data.user.email).toBe(testUser.email);
      expect(data.data.user.name).toBe(testUser.name);
      expect(data.data.user.password).toBeUndefined();
      expect(data.data.accessToken).toBeDefined();

      accessToken = data.data.accessToken;
    });

    test('should reject duplicate email', async () => {
      const response = await app.handle(
        new Request('http://localhost/api/v1/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(testUser),
        })
      );

      const data = await response.json();

      expect(response.status).toBe(409);
      expect(data.success).toBe(false);
      expect(data.error.code).toBe('CONFLICT');
    });

    test('should reject invalid email', async () => {
      const response = await app.handle(
        new Request('http://localhost/api/v1/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: 'invalid-email',
            password: 'Test123!@#',
          }),
        })
      );

      expect(response.status).toBe(400);
    });

    test('should reject weak password', async () => {
      const response = await app.handle(
        new Request('http://localhost/api/v1/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: 'test2@example.com',
            password: '123',
          }),
        })
      );

      expect(response.status).toBe(400);
    });
  });

  describe('POST /api/v1/auth/login', () => {
    test('should login successfully', async () => {
      const response = await app.handle(
        new Request('http://localhost/api/v1/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: testUser.email,
            password: testUser.password,
          }),
        })
      );

      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.data.user.email).toBe(testUser.email);
      expect(data.data.accessToken).toBeDefined();
    });

    test('should reject invalid credentials', async () => {
      const response = await app.handle(
        new Request('http://localhost/api/v1/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: testUser.email,
            password: 'WrongPassword123!',
          }),
        })
      );

      const data = await response.json();

      expect(response.status).toBe(401);
      expect(data.success).toBe(false);
      expect(data.error.code).toBe('UNAUTHORIZED');
    });

    test('should reject non-existent user', async () => {
      const response = await app.handle(
        new Request('http://localhost/api/v1/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: 'nonexistent@example.com',
            password: 'Test123!@#',
          }),
        })
      );

      const data = await response.json();

      expect(response.status).toBe(401);
      expect(data.success).toBe(false);
    });
  });

  describe('GET /api/v1/auth/me', () => {
    test('should get current user profile', async () => {
      const response = await app.handle(
        new Request('http://localhost/api/v1/auth/me', {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        })
      );

      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.data.email).toBe(testUser.email);
    });

    test('should reject request without token', async () => {
      const response = await app.handle(
        new Request('http://localhost/api/v1/auth/me', {
          method: 'GET',
        })
      );

      const data = await response.json();

      expect(response.status).toBe(401);
      expect(data.success).toBe(false);
    });

    test('should reject invalid token', async () => {
      const response = await app.handle(
        new Request('http://localhost/api/v1/auth/me', {
          method: 'GET',
          headers: {
            Authorization: 'Bearer invalid-token',
          },
        })
      );

      const data = await response.json();

      expect(response.status).toBe(401);
      expect(data.success).toBe(false);
    });
  });
});

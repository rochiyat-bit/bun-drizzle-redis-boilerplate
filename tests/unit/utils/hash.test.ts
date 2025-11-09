import { describe, test, expect } from 'bun:test';
import { hashPassword, verifyPassword, generateToken, generateSecureString } from '../../../src/lib/utils/hash.util';

describe('Hash Utilities', () => {
  describe('hashPassword', () => {
    test('should hash password successfully', async () => {
      const password = 'Test123!@#';
      const hash = await hashPassword(password);

      expect(hash).toBeDefined();
      expect(hash).not.toBe(password);
      expect(hash.length).toBeGreaterThan(0);
    });

    test('should generate different hashes for same password', async () => {
      const password = 'Test123!@#';
      const hash1 = await hashPassword(password);
      const hash2 = await hashPassword(password);

      expect(hash1).not.toBe(hash2);
    });
  });

  describe('verifyPassword', () => {
    test('should verify correct password', async () => {
      const password = 'Test123!@#';
      const hash = await hashPassword(password);
      const isValid = await verifyPassword(password, hash);

      expect(isValid).toBe(true);
    });

    test('should reject incorrect password', async () => {
      const password = 'Test123!@#';
      const wrongPassword = 'Wrong123!@#';
      const hash = await hashPassword(password);
      const isValid = await verifyPassword(wrongPassword, hash);

      expect(isValid).toBe(false);
    });
  });

  describe('generateToken', () => {
    test('should generate token with default length', () => {
      const token = generateToken();

      expect(token).toBeDefined();
      expect(token.length).toBe(64); // 32 bytes * 2 (hex)
    });

    test('should generate token with custom length', () => {
      const length = 16;
      const token = generateToken(length);

      expect(token).toBeDefined();
      expect(token.length).toBe(length * 2); // bytes * 2 (hex)
    });

    test('should generate different tokens', () => {
      const token1 = generateToken();
      const token2 = generateToken();

      expect(token1).not.toBe(token2);
    });
  });

  describe('generateSecureString', () => {
    test('should generate string with default length', () => {
      const str = generateSecureString();

      expect(str).toBeDefined();
      expect(str.length).toBe(16);
    });

    test('should generate string with custom length', () => {
      const length = 32;
      const str = generateSecureString(length);

      expect(str).toBeDefined();
      expect(str.length).toBe(length);
    });

    test('should generate different strings', () => {
      const str1 = generateSecureString();
      const str2 = generateSecureString();

      expect(str1).not.toBe(str2);
    });
  });
});

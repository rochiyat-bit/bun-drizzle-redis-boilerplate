import { describe, test, expect } from 'bun:test';
import {
  calculatePagination,
  getPaginationValues,
  validatePagination,
} from '../../../src/lib/utils/pagination.util';

describe('Pagination Utilities', () => {
  describe('calculatePagination', () => {
    test('should calculate pagination meta correctly', () => {
      const meta = calculatePagination(1, 10, 50);

      expect(meta.page).toBe(1);
      expect(meta.limit).toBe(10);
      expect(meta.total).toBe(50);
      expect(meta.totalPages).toBe(5);
      expect(meta.hasNext).toBe(true);
      expect(meta.hasPrev).toBe(false);
    });

    test('should handle last page correctly', () => {
      const meta = calculatePagination(5, 10, 50);

      expect(meta.hasNext).toBe(false);
      expect(meta.hasPrev).toBe(true);
    });

    test('should handle single page correctly', () => {
      const meta = calculatePagination(1, 10, 5);

      expect(meta.totalPages).toBe(1);
      expect(meta.hasNext).toBe(false);
      expect(meta.hasPrev).toBe(false);
    });
  });

  describe('getPaginationValues', () => {
    test('should return correct values with valid params', () => {
      const result = getPaginationValues({ page: 2, limit: 20 });

      expect(result.page).toBe(2);
      expect(result.limit).toBe(20);
      expect(result.skip).toBe(20);
      expect(result.take).toBe(20);
    });

    test('should use defaults when no params provided', () => {
      const result = getPaginationValues({});

      expect(result.page).toBe(1);
      expect(result.limit).toBe(10);
      expect(result.skip).toBe(0);
      expect(result.take).toBe(10);
    });

    test('should cap limit at 100', () => {
      const result = getPaginationValues({ limit: 200 });

      expect(result.limit).toBe(100);
      expect(result.take).toBe(100);
    });

    test('should handle page 0 by converting to 1', () => {
      const result = getPaginationValues({ page: 0 });

      expect(result.page).toBe(1);
      expect(result.skip).toBe(0);
    });
  });

  describe('validatePagination', () => {
    test('should return valid pagination params', () => {
      const result = validatePagination(2, 20);

      expect(result.page).toBe(2);
      expect(result.limit).toBe(20);
    });

    test('should use defaults for invalid values', () => {
      const result = validatePagination(-1, 0);

      expect(result.page).toBe(1);
      expect(result.limit).toBe(10);
    });

    test('should cap limit at 100', () => {
      const result = validatePagination(1, 500);

      expect(result.limit).toBe(10); // Falls back to default since > 100
    });
  });
});

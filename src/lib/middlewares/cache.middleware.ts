import { Elysia } from 'elysia';
import { cache } from '../cache/redis';

/**
 * Cache middleware for caching responses
 * @param ttl - Time to live in seconds
 */
export const cacheMiddleware = (ttl: number = 60) => {
  return new Elysia({ name: 'cache' })
    .derive(async ({ request, path }) => {
      // Only cache GET requests
      if (request.method !== 'GET') {
        return { cacheKey: null, cached: null };
      }

      // Generate cache key from path and query params
      const url = new URL(request.url);
      const cacheKey = `cache:${path}:${url.search}`;

      // Try to get cached response
      const cached = await cache.get(cacheKey);

      return { cacheKey, cached };
    })
    .onAfterHandle(async ({ cacheKey, cached, response }) => {
      // Return cached response if available
      if (cached) {
        return cached;
      }

      // Cache the response if cache key exists
      if (cacheKey && response) {
        await cache.set(cacheKey, response, ttl);
      }

      return response;
    });
};

/**
 * Invalidate cache helper
 */
export async function invalidateCache(pattern: string) {
  await cache.delPattern(`cache:${pattern}*`);
}

import { beforeAll, afterAll } from 'bun:test';
import { prisma } from '../src/config/database';

/**
 * Test setup and teardown
 */

beforeAll(async () => {
  console.log('🧪 Setting up test environment...');

  // Ensure database connection
  try {
    await prisma.$connect();
    console.log('✅ Test database connected');
  } catch (error) {
    console.error('❌ Failed to connect to test database:', error);
    throw error;
  }
});

afterAll(async () => {
  console.log('🧹 Cleaning up test environment...');

  // Disconnect from database
  await prisma.$disconnect();

  console.log('✅ Test environment cleaned up');
});

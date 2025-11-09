import { app } from './app';
import { env } from './config/env';
import { connectDatabase } from './config/database';

/**
 * Start server
 */
async function start() {
  try {
    // Connect to database
    await connectDatabase();

    // Start Elysia server
    app.listen(env.PORT, () => {
      console.log('');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('🚀 Server is running!');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('');
      console.log(`📍 Server URL:    http://localhost:${env.PORT}`);
      console.log(`📚 API Docs:      http://localhost:${env.PORT}/swagger`);
      console.log(`❤️  Health Check: http://localhost:${env.PORT}/health`);
      console.log('');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('');
      console.log('🔥 Blazingly fast with Bun ' + Bun.version);
      console.log('⚡ Type-safe with Elysia');
      console.log('');
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// Handle uncaught errors
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

// Start the server
start();

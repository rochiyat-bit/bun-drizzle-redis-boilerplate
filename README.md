# Bun + Elysia Production-Ready Boilerplate 🚀⚡

> A blazingly fast, type-safe, and production-ready REST API boilerplate built with bleeding-edge technologies.

## Features

- ⚡ **Ultra-Fast Performance** - Powered by Bun runtime (3x faster than Node.js)
- 🔒 **Type-Safe** - End-to-end type safety with TypeScript and Elysia.t validation
- 🗄️ **Modern Database** - PostgreSQL 16 with Prisma ORM
- 🔐 **Secure Authentication** - JWT-based auth with bcrypt password hashing
- 📦 **Redis Caching** - High-performance caching layer
- 🐳 **Docker Ready** - Complete containerization with Docker Compose
- 📚 **Auto Documentation** - Interactive Swagger/OpenAPI docs
- 🧪 **Built-in Testing** - Unit and integration tests with Bun Test
- ✅ **Production Ready** - Error handling, validation, pagination, and more

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| [Bun](https://bun.sh) | 1.x | Ultra-fast JavaScript runtime |
| [Elysia](https://elysiajs.com) | 1.x | Type-safe web framework |
| [TypeScript](https://www.typescriptlang.org) | 5.x | Type safety |
| [PostgreSQL](https://www.postgresql.org) | 16 | Database |
| [Prisma](https://www.prisma.io) | 5.x | Type-safe ORM |
| [Redis](https://redis.io) | 7.x | Caching layer |
| [Docker](https://www.docker.com) | Latest | Containerization |

## Quick Start

### Prerequisites

- [Bun](https://bun.sh) >= 1.0.0
- [PostgreSQL](https://www.postgresql.org) >= 16
- [Redis](https://redis.io) >= 7
- [Docker](https://www.docker.com) (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bun-elysia-api
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env
   # Edit .env and update the values
   ```

4. **Generate Prisma client**
   ```bash
   bun run prisma:generate
   ```

5. **Run database migrations**
   ```bash
   bun run prisma:migrate
   ```

6. **Seed the database** (optional)
   ```bash
   bun run prisma:seed
   ```

7. **Start development server**
   ```bash
   bun run dev
   ```

The API will be available at:
- Server: http://localhost:3000
- Swagger Docs: http://localhost:3000/swagger
- Health Check: http://localhost:3000/health

## Docker Setup

### Using Docker Compose (Recommended)

```bash
# Start all services
docker-compose up -d

# Start with database management tools
docker-compose --profile tools up -d

# View logs
docker-compose logs -f app

# Stop all services
docker-compose down
```

Services:
- **API**: http://localhost:3000
- **PostgreSQL**: localhost:5432
- **Redis**: localhost:6379
- **pgAdmin**: http://localhost:5050 (admin@admin.com / admin)
- **Redis Commander**: http://localhost:8081

## Project Structure

```
src/
├── modules/              # Feature modules
│   ├── auth/            # Authentication
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.dto.ts
│   │   └── auth.routes.ts
│   ├── todos/           # Todo management
│   │   ├── todos.controller.ts
│   │   ├── todos.service.ts
│   │   ├── todos.dto.ts
│   │   └── todos.routes.ts
│   └── users/           # User management
│       ├── users.controller.ts
│       ├── users.service.ts
│       ├── users.dto.ts
│       └── users.routes.ts
├── lib/                 # Shared libraries
│   ├── plugins/
│   ├── middlewares/     # Auth, error, cache middlewares
│   ├── utils/           # Utility functions
│   ├── errors/          # Error classes & handler
│   └── cache/           # Redis client
├── config/              # Configuration
│   ├── env.ts          # Environment validation
│   └── database.ts     # Database connection
├── types/               # TypeScript types
├── tests/               # Test files
│   ├── unit/
│   ├── integration/
│   └── setup.ts
├── prisma/              # Prisma schema & migrations
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
├── app.ts               # Elysia app setup
└── index.ts             # Entry point
```

## API Endpoints

### Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/v1/auth/register` | Register new user | No |
| POST | `/api/v1/auth/login` | Login user | No |
| GET | `/api/v1/auth/me` | Get current user | Yes |

### Todos

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/todos` | Get all todos | Yes |
| GET | `/api/v1/todos/stats` | Get todo statistics | Yes |
| GET | `/api/v1/todos/:id` | Get todo by ID | Yes |
| POST | `/api/v1/todos` | Create new todo | Yes |
| PATCH | `/api/v1/todos/:id` | Update todo | Yes |
| DELETE | `/api/v1/todos/:id` | Delete todo | Yes |

### Users

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/users` | Get all users | Admin |
| GET | `/api/v1/users/:id` | Get user by ID | Yes |
| GET | `/api/v1/users/:id/stats` | Get user statistics | Yes |
| PATCH | `/api/v1/users/:id` | Update user | Yes |
| POST | `/api/v1/users/:id/change-password` | Change password | Yes |
| DELETE | `/api/v1/users/:id` | Delete user | Yes |

## Environment Variables

```env
# Application
NODE_ENV=development
PORT=3000
API_PREFIX=/api/v1

# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/bun_db"

# Redis
REDIS_URL="redis://localhost:6379"

# JWT
JWT_SECRET="your-super-secret-jwt-key-min-32-chars"
JWT_EXPIRES_IN="7d"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-min-32-chars"
JWT_REFRESH_EXPIRES_IN="30d"

# CORS
CORS_ORIGIN="*"

# Rate Limiting
RATE_LIMIT_MAX=100
RATE_LIMIT_WINDOW=60000
```

## Testing

### Run all tests
```bash
bun test
```

### Run tests in watch mode
```bash
bun test --watch
```

### Run tests with coverage
```bash
bun test --coverage
```

### Test credentials (after seeding)
```
Admin:  admin@example.com / Admin123!
Users:  john@example.com  / Password123!
        jane@example.com  / Password123!
        bob@example.com   / Password123!
```

## Database Management

### Prisma Commands

```bash
# Generate Prisma Client
bun run prisma:generate

# Create migration
bun run prisma:migrate

# Deploy migrations (production)
bun run prisma:migrate:prod

# Open Prisma Studio
bun run prisma:studio

# Seed database
bun run prisma:seed

# Reset database (⚠️ deletes all data)
bun run prisma:reset
```

## Development

### Start development server
```bash
bun run dev
```

### Build for production
```bash
bun run build
```

### Start production server
```bash
bun run start
```

### Type checking
```bash
bun run type-check
```

## Features in Detail

### Type-Safe Validation

Using Elysia.t (TypeBox) for runtime validation:

```typescript
const createTodoDto = t.Object({
  title: t.String({ minLength: 1, maxLength: 255 }),
  description: t.Optional(t.String()),
  priority: t.Optional(t.Union([
    t.Literal('LOW'),
    t.Literal('MEDIUM'),
    t.Literal('HIGH'),
  ])),
});
```

### Automatic Type Inference

```typescript
// Automatic type inference from DTOs
export type CreateTodoInput = typeof createTodoDto.static;
```

### JWT Authentication

Secure authentication with JWT tokens:

```typescript
// Protected routes
.use(authMiddleware)
.get('/profile', ({ user }) => {
  return user; // Typed user object
})
```

### Redis Caching

Built-in caching utilities:

```typescript
// Get from cache
const data = await cache.get('key');

// Set with TTL
await cache.set('key', value, 60); // 60 seconds

// Delete pattern
await cache.delPattern('user:*');
```

### Error Handling

Consistent error responses:

```typescript
throw new AppError('Message', 400, 'ERROR_CODE');
throw new NotFoundError('Resource not found');
throw new UnauthorizedError('Invalid credentials');
```

### Pagination

Built-in pagination utilities:

```typescript
const { data, meta } = await todosService.findAll(userId, {
  page: 1,
  limit: 10,
  sortBy: 'createdAt',
  sortOrder: 'desc',
});
```

## Deployment

### Railway

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Deploy
railway up
```

### Fly.io

```bash
# Install Fly CLI
curl -L https://fly.io/install.sh | sh

# Login
fly auth login

# Deploy
fly launch
```

### Environment Setup

Don't forget to set environment variables in your deployment platform:
- DATABASE_URL
- REDIS_URL
- JWT_SECRET
- JWT_REFRESH_SECRET

## Performance

Bun is incredibly fast compared to Node.js:

- **3x faster** server startup
- **4x faster** package installation
- **2x faster** test execution
- **Native TypeScript** support (no transpilation needed)

## Security Features

- ✅ Bcrypt password hashing (cost factor: 10)
- ✅ JWT token authentication
- ✅ CORS protection
- ✅ Input validation
- ✅ SQL injection prevention (Prisma)
- ✅ XSS protection
- ✅ Rate limiting ready

## Best Practices

1. **Environment Variables**: Never commit `.env` files
2. **Secrets**: Use strong JWT secrets (min 32 characters)
3. **Database**: Run migrations before deployment
4. **Caching**: Use Redis for frequently accessed data
5. **Error Handling**: Always use custom error classes
6. **Validation**: Validate all inputs with Elysia.t
7. **Testing**: Write tests for critical paths

## Troubleshooting

### Database connection errors
```bash
# Check PostgreSQL is running
pg_isready -h localhost -p 5432

# Check connection string in .env
echo $DATABASE_URL
```

### Redis connection errors
```bash
# Check Redis is running
redis-cli ping

# Should return: PONG
```

### Prisma Client not found
```bash
# Regenerate Prisma Client
bun run prisma:generate
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - feel free to use this boilerplate for your projects!

## Acknowledgments

- [Bun](https://bun.sh) - The incredibly fast JavaScript runtime
- [Elysia](https://elysiajs.com) - Type-safe web framework
- [Prisma](https://www.prisma.io) - Next-generation ORM

---

Built with ❤️ using Bun and Elysia

**Happy coding! 🚀**

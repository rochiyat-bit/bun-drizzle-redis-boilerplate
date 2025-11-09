import { PrismaClient, Role, Priority } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clear existing data
  await prisma.todo.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.user.deleteMany();

  // Create admin user
  const admin = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      password: await Bun.password.hash('Admin123!', {
        algorithm: 'bcrypt',
        cost: 10,
      }),
      name: 'Admin User',
      role: Role.ADMIN,
    },
  });

  console.log('✅ Created admin user:', admin.email);

  // Create regular users
  const users = await Promise.all([
    prisma.user.create({
      data: {
        email: 'john@example.com',
        password: await Bun.password.hash('Password123!', {
          algorithm: 'bcrypt',
          cost: 10,
        }),
        name: 'John Doe',
        role: Role.USER,
      },
    }),
    prisma.user.create({
      data: {
        email: 'jane@example.com',
        password: await Bun.password.hash('Password123!', {
          algorithm: 'bcrypt',
          cost: 10,
        }),
        name: 'Jane Smith',
        role: Role.USER,
      },
    }),
    prisma.user.create({
      data: {
        email: 'bob@example.com',
        password: await Bun.password.hash('Password123!', {
          algorithm: 'bcrypt',
          cost: 10,
        }),
        name: 'Bob Johnson',
        role: Role.USER,
      },
    }),
  ]);

  console.log(`✅ Created ${users.length} regular users`);

  // Create tags
  const tags = await Promise.all([
    prisma.tag.create({ data: { name: 'Work', color: '#EF4444' } }),
    prisma.tag.create({ data: { name: 'Personal', color: '#3B82F6' } }),
    prisma.tag.create({ data: { name: 'Urgent', color: '#F59E0B' } }),
    prisma.tag.create({ data: { name: 'Shopping', color: '#10B981' } }),
    prisma.tag.create({ data: { name: 'Health', color: '#8B5CF6' } }),
    prisma.tag.create({ data: { name: 'Learning', color: '#EC4899' } }),
    prisma.tag.create({ data: { name: 'Home', color: '#06B6D4' } }),
    prisma.tag.create({ data: { name: 'Finance', color: '#14B8A6' } }),
  ]);

  console.log(`✅ Created ${tags.length} tags`);

  // Create todos
  const todoTitles = [
    'Complete project documentation',
    'Review pull requests',
    'Prepare presentation',
    'Update dependencies',
    'Write unit tests',
    'Fix bug in authentication',
    'Optimize database queries',
    'Refactor code structure',
    'Setup CI/CD pipeline',
    'Conduct code review',
    'Buy groceries',
    'Schedule dentist appointment',
    'Pay electricity bill',
    'Call insurance company',
    'Renew gym membership',
    'Book flight tickets',
    'Plan weekend trip',
    'Read new book',
    'Learn TypeScript',
    'Practice guitar',
    'Meal prep for the week',
    'Clean apartment',
    'Water plants',
    'Organize closet',
    'Update resume',
    'Network with professionals',
    'Attend conference',
    'Submit expense report',
    'Review quarterly goals',
    'Backup important files',
  ];

  const priorities = [Priority.LOW, Priority.MEDIUM, Priority.HIGH];
  const allUsers = [admin, ...users];

  for (let i = 0; i < todoTitles.length; i++) {
    const user = allUsers[i % allUsers.length];
    const priority = priorities[i % priorities.length];
    const tagCount = Math.floor(Math.random() * 3) + 1;
    const selectedTags = tags.sort(() => 0.5 - Math.random()).slice(0, tagCount);

    await prisma.todo.create({
      data: {
        title: todoTitles[i],
        description: `Description for: ${todoTitles[i]}`,
        completed: Math.random() > 0.7,
        priority,
        dueDate: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000),
        userId: user.id,
        tags: {
          connect: selectedTags.map((tag) => ({ id: tag.id })),
        },
      },
    });
  }

  console.log(`✅ Created ${todoTitles.length} todos`);

  console.log('\n📋 Test Credentials:');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('Admin:  admin@example.com / Admin123!');
  console.log('Users:  john@example.com  / Password123!');
  console.log('        jane@example.com  / Password123!');
  console.log('        bob@example.com   / Password123!');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

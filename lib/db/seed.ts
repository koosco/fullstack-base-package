import { db } from './index'
import { users, posts } from './schema'
import bcrypt from 'bcryptjs'

async function main() {
  console.log('🌱 Seeding database...')

  // Hash password
  const hashedPassword = await bcrypt.hash('admin123', 10)

  // Create users
  const [admin, user] = await db
    .insert(users)
    .values([
      {
        email: 'admin@example.com',
        name: 'Admin User',
        password: hashedPassword,
        role: 'ADMIN',
      },
      {
        email: 'user@example.com',
        name: 'Regular User',
        password: hashedPassword,
        role: 'USER',
      },
    ])
    .returning()

  console.log('✅ Created users:', admin.email, user.email)

  // Create sample posts
  await db.insert(posts).values([
    {
      title: 'First Post',
      content: 'This is the first post content',
      published: true,
      authorId: admin.id,
    },
    {
      title: 'Second Post',
      content: 'This is the second post content',
      published: false,
      authorId: user.id,
    },
  ])

  console.log('✅ Created sample posts')
  console.log('\n🎉 Database seeded successfully!')
  console.log('\nLogin credentials:')
  console.log('  Admin: admin@example.com / admin123')
  console.log('  User: user@example.com / admin123')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(() => {
    process.exit(0)
  })

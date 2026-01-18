# Next.js Fullstack Template - LLM Collaboration Guide

## 🎯 Project Overview

**Purpose**: Reusable Next.js fullstack template for rapid MVP development
**Goal**: Clone and launch new services in under 1 day
**Strategy**: LLM-optimized architecture with maximum code reuse

---

## 🏗️ Architecture Philosophy

### Fullstack in One Project
```
✅ Frontend (React Server Components)
✅ Backend (Server Actions + API Routes)
✅ Database (Drizzle ORM)
✅ Authentication (NextAuth.js)
✅ Deployment (Docker)
```

### Key Principles
- **TypeScript First**: Full type safety across frontend/backend
- **LLM-Friendly**: Structure optimized for AI code generation
- **Convention over Configuration**: Minimal boilerplate
- **Server Actions over API Routes**: Simpler, type-safe communication

---

## 📁 Project Structure

```
/
├── app/                      # Next.js App Router
│   ├── (auth)/              # Auth group routes
│   │   ├── login/
│   │   └── register/
│   ├── (dashboard)/         # Protected routes
│   │   ├── layout.tsx       # Shared dashboard layout
│   │   └── page.tsx         # Main dashboard
│   ├── api/                 # API Routes (when needed)
│   │   └── auth/[...nextauth]/
│   ├── actions/             # Server Actions (primary backend)
│   │   ├── auth.ts
│   │   └── [feature].ts
│   └── layout.tsx
│
├── components/              # React components
│   ├── ui/                 # shadcn/ui components
│   ├── forms/              # Form components
│   └── layouts/            # Layout components
│
├── lib/                    # Shared utilities
│   ├── db/                # Drizzle ORM
│   │   ├── schema.ts      # Database schema
│   │   ├── index.ts       # DB client
│   │   └── seed.ts        # Seed data
│   ├── auth.ts            # Auth config
│   ├── utils.ts           # Helper functions
│   └── validations.ts     # Zod schemas
│
├── drizzle/               # Migrations
│
├── public/                # Static assets
├── types/                 # TypeScript types
└── docker-compose.yml     # Deployment config
```

---

## 🛠️ Makefile Commands (Quick Reference)

This project includes a comprehensive Makefile for easy project management.

### Most Common Commands
```bash
make help          # Show all available commands
make setup         # Complete project setup (install + env + db + seed)
make dev           # Start development server
make build         # Build for production
make db-push       # Push database schema changes
make db-reset      # Reset database (push + seed)
make lint          # Run ESLint
make type-check    # Run TypeScript type checking
make docker-up     # Start Docker services
```

### Utility Commands
```bash
make new-component name=MyComponent  # Create new component boilerplate
make new-action name=myAction        # Create new server action boilerplate
make clean         # Clean build artifacts
make info          # Display project information
```

**See README.md for complete list of Makefile commands**

---

## 🤖 LLM Collaboration Guidelines

### Effective Prompting Patterns

#### ✅ GOOD Prompts (Specific, Structured)
```
"Create a products CRUD in app/dashboard/products using:
- Server Actions in app/actions/products.ts
- shadcn Table component for listing
- shadcn Form for create/edit
- Drizzle model with fields: name (text), price (real),
  category (text), createdAt (timestamp)"
```

#### ❌ BAD Prompts (Vague, Unstructured)
```
"Make a product page"
```

### Real-World Prompt Examples

#### Example 1: New CRUD Feature
```
"Create Products CRUD following the Posts pattern:

Drizzle Schema (lib/db/schema.ts):
- name: text, required
- price: real, required
- category: text, required
- inStock: boolean, default true

Server Actions (app/actions/products.ts):
- getProducts(), getProduct(id), createProduct(), updateProduct(), deleteProduct()

UI Pages:
- List: app/dashboard/products/page.tsx
- Create: app/dashboard/products/new/page.tsx
- Edit: app/dashboard/products/[id]/edit/page.tsx

Use ProductForm component like PostForm for create/edit.
After creation, run: make db-push"
```

#### Example 2: Add Feature to Existing Model
```
"Add category field to Posts:

1. Update lib/db/schema.ts: add category: text field
2. Update app/actions/posts.ts: add category to create/update
3. Update components/posts/post-form.tsx: add category input (shadcn Select)
4. Add category filter to posts list page
5. Run: make db-push && make db-reset"
```

#### Example 3: Admin-Only Feature
```
"Create Orders management (admin-only) following Users CRUD pattern:

- userId relation to users table
- status enum: ['PENDING', 'COMPLETED', 'CANCELLED']
- Admin can view all orders and change status
- Regular users can only view their own orders

Include:
- Middleware protection for /dashboard/orders route
- Role check in Server Actions
- Conditional navigation in sidebar"
```

---

## 🔧 Tech Stack

### Core
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript 5+
- **Runtime**: Node.js 20+

### Frontend
- **UI Library**: React 18+
- **Components**: shadcn/ui (Radix UI + Tailwind)
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form + Zod
- **State**: React Server Components (minimal client state)

### Backend
- **API**: Server Actions (primary), API Routes (when needed)
- **ORM**: Prisma
- **Validation**: Zod
- **Auth**: NextAuth.js v5

### Database
- **Primary**: PostgreSQL 16
- **Dev**: SQLite (optional)
- **Cache**: Redis (optional)

### DevOps
- **Container**: Docker + Docker Compose
- **Process Manager**: PM2 (optional)

---

## 🚀 Quick Start Commands

### Initial Setup
```bash
# Clone template
git clone [template-repo] my-new-service
cd my-new-service

# Install dependencies
npm install

# Setup database
cp .env.example .env
# Edit DATABASE_URL in .env
npx prisma generate
npx prisma db push

# Run development server
npm run dev
```

### Common Development Tasks
```bash
# Add new Prisma model
npx prisma format              # Format schema
npx prisma generate            # Generate client
npx prisma db push             # Push to database
npx prisma studio              # Open GUI

# Add shadcn component
npx shadcn-ui@latest add [component-name]

# Type checking
npm run type-check

# Build for production
npm run build
npm start
```

---

## 📝 Code Conventions

### File Naming
```
✅ kebab-case: user-profile.tsx, auth-form.tsx
✅ PascalCase for components: UserProfile.tsx
✅ camelCase for utilities: getUserData.ts
```

### Server Actions Pattern
```typescript
// app/actions/users.ts
'use server'

import { db } from '@/lib/db'
import { users } from '@/lib/db/schema'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { desc } from 'drizzle-orm'

const UserSchema = z.object({
  name: z.string().min(2),
  email: z.string().email()
})

export async function createUser(formData: FormData) {
  // 1. Validate
  const validated = UserSchema.parse({
    name: formData.get('name'),
    email: formData.get('email')
  })

  // 2. Database operation
  const [user] = await db.insert(users)
    .values(validated)
    .returning()

  // 3. Revalidate cache
  revalidatePath('/dashboard/users')

  return user
}

export async function getUsers() {
  return await db
    .select()
    .from(users)
    .orderBy(desc(users.createdAt))
}
```

### Component Pattern (Server Component)
```typescript
// app/dashboard/users/page.tsx
import { getUsers } from '@/app/actions/users'
import { UserTable } from '@/components/users/user-table'
import { CreateUserButton } from '@/components/users/create-user-button'

export default async function UsersPage() {
  const users = await getUsers()

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Users</h1>
        <CreateUserButton />
      </div>
      <UserTable data={users} />
    </div>
  )
}
```

### Drizzle Schema Pattern
```typescript
// lib/db/schema.ts
import { pgTable, serial, text, timestamp, boolean, integer, pgEnum } from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm'

export const roleEnum = pgEnum('role', ['USER', 'ADMIN'])

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  password: text('password').notNull(),
  role: roleEnum('role').default('USER').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

export const posts = pgTable('posts', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  content: text('content'),
  published: boolean('published').default(false).notNull(),
  authorId: integer('author_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// Relations for joins
export const usersRelations = relations(users, ({ many }) => ({
  posts: many(posts),
}))

export const postsRelations = relations(posts, ({ one }) => ({
  author: one(users, {
    fields: [posts.authorId],
    references: [users.id],
  }),
}))
```

**Key Differences from Prisma:**
- SQL-like TypeScript syntax instead of custom DSL
- Direct column type definitions (text, integer, timestamp)
- Explicit `.notNull()`, `.unique()`, `.default()` modifiers
- Relations defined separately for better type inference
- More intuitive for developers familiar with SQL

---

## 🎨 UI Component Guidelines

### shadcn/ui Integration
```bash
# Install commonly used components
npx shadcn-ui@latest add button
npx shadcn-ui@latest add form
npx shadcn-ui@latest add input
npx shadcn-ui@latest add table
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add card
npx shadcn-ui@latest add dropdown-menu
```

### Form Pattern with Server Actions
```typescript
// components/users/create-user-form.tsx
'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { createUser } from '@/app/actions/users'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email()
})

export function CreateUserForm() {
  const form = useForm({
    resolver: zodResolver(schema)
  })

  async function onSubmit(data: z.infer<typeof schema>) {
    const formData = new FormData()
    formData.append('name', data.name)
    formData.append('email', data.email)
    await createUser(formData)
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <Input {...form.register('name')} placeholder="Name" />
      <Input {...form.register('email')} type="email" placeholder="Email" />
      <Button type="submit">Create</Button>
    </form>
  )
}
```

---

## 🔐 Authentication Setup

### NextAuth.js Configuration
```typescript
// lib/auth.ts
import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { prisma } from '@/lib/db'
import bcrypt from 'bcryptjs'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email }
        })

        if (!user || !user.password) {
          return null
        }

        const isValid = await bcrypt.compare(credentials.password, user.password)

        if (!isValid) {
          return null
        }

        return {
          id: user.id.toString(),
          email: user.email,
          name: user.name
        }
      }
    })
  ],
  session: {
    strategy: 'jwt'
  },
  pages: {
    signIn: '/login'
  }
}
```

### Protected Route Pattern
```typescript
// app/dashboard/layout.tsx
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'

export default async function DashboardLayout({
  children
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen">
      <nav>{/* Navigation */}</nav>
      <main>{children}</main>
    </div>
  )
}
```

---

## 🐳 Deployment

### Docker Configuration
```dockerfile
# Dockerfile
FROM node:20-alpine AS base

# Dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Builder
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npx prisma generate
RUN npm run build

# Runner
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

```yaml
# docker-compose.yml
version: '3.8'

services:
  app:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgresql://postgres:password@postgres:5432/mydb
      NEXTAUTH_URL: http://localhost:3000
      NEXTAUTH_SECRET: your-secret-key
    depends_on:
      - postgres

  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
      POSTGRES_DB: mydb
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

volumes:
  postgres_data:
```

---

## 📚 Learning from Complete Examples

This template includes two complete CRUD implementations:

### Posts CRUD - Basic Pattern
**Location**: `app/(dashboard)/dashboard/posts/`
**Learn**: Server Actions, reusable forms, published/draft toggle, author relations

**Key Files**:
- `app/actions/posts.ts` - Complete Server Actions pattern
- `components/posts/post-form.tsx` - Reusable form for create/edit
- `app/(dashboard)/dashboard/posts/page.tsx` - List with table

**Use as template**: Copy structure for new basic CRUD features

### Users CRUD - Admin-Only Pattern
**Location**: `app/(dashboard)/dashboard/users/`
**Learn**: Role-based access control, self-modification prevention, admin actions

**Key Patterns**:
```typescript
// Middleware: Route-level protection
const adminRoutes = ['/dashboard/users']
if (isAdminRoute && role !== 'ADMIN') redirect('/dashboard')

// Server Action: Data-level protection
if (!session?.user || session.user.role !== 'ADMIN') {
  return { success: false, error: 'Unauthorized' }
}

// Self-deletion prevention
if (Number(session.user.id) === id) {
  return { success: false, error: 'Cannot delete your own account' }
}
```

**Use as template**: Copy structure for admin-only management features

---

## 🔐 Role-Based Access Control (RBAC)

### 3-Layer Protection Strategy

**Layer 1: Middleware** (Route-level)
```typescript
// middleware.ts
const adminRoutes = ['/dashboard/users']
if (isAdminRoute && req.auth?.user?.role !== 'ADMIN') {
  return NextResponse.redirect(new URL('/dashboard', req.url))
}
```

**Layer 2: Server Actions** (Data-level - Required)
```typescript
// app/actions/*.ts
const session = await auth()
if (!session?.user || session.user.role !== 'ADMIN') {
  return { success: false, error: 'Unauthorized' }
}
```

**Layer 3: UI Conditional Rendering** (UX improvement)
```typescript
// components/layouts/sidebar.tsx
...(userRole === 'ADMIN' ? [{ name: 'Users', href: '/dashboard/users' }] : [])
```

### Self-Modification Prevention
```typescript
// Prevent self-deletion
if (Number(session.user.id) === targetId) {
  return { error: 'Cannot delete your own account' }
}

// Prevent self-demotion
if (Number(session.user.id) === targetId && newRole !== 'ADMIN') {
  return { error: 'Cannot remove your own admin role' }
}
```

### Extending Roles
```typescript
// lib/db/schema.ts
export const roleEnum = pgEnum('role', ['USER', 'MODERATOR', 'ADMIN'])

// Use in middleware/actions
if (req.auth?.user?.role === 'MODERATOR' || req.auth?.user?.role === 'ADMIN')
```

---

## 🔄 Common Workflows for New Features

### Workflow 1: Add New CRUD Feature
```bash
# LLM Prompt:
"Create [Feature] CRUD with:
1. Drizzle model in lib/db/schema.ts
2. Server Actions in app/actions/[feature].ts
3. List page in app/dashboard/[feature]/page.tsx
4. Create/Edit form component
5. shadcn Table for listing"

# Steps (Using Makefile):
1. Update lib/db/schema.ts
2. Run: make db-push
3. Create app/actions/[feature].ts
4. Create app/dashboard/[feature]/page.tsx
5. Create components/[feature]/ components

# Steps (Using npm):
1. Update lib/db/schema.ts
2. Run: npm run db:push
3. Create app/actions/[feature].ts
4. Create app/dashboard/[feature]/page.tsx
5. Create components/[feature]/ components
```

### Workflow 2: Add Authentication to Existing Model
```typescript
// LLM Prompt:
"Add user authentication to [Model]:
- Add userId field to [Model]
- Create relation to User
- Update Server Actions to use session
- Filter queries by current user"
```

### Workflow 3: Add API Endpoint (External Integration)
```typescript
// app/api/webhooks/[service]/route.ts
import { NextRequest } from 'next/server'

export async function POST(request: NextRequest) {
  const payload = await request.json()

  // Process webhook

  return Response.json({ success: true })
}
```

---

## 🛠️ Daily Development with Makefile

### Quick Start Workflow
```bash
# Morning: Start project
make dev

# Create new feature
make new-component name=ProductCard
make new-action name=products

# After schema changes
make db-push

# Before commit
make check  # lint + type-check
make build  # verify build
```

### Database Workflow
```bash
# Schema changes
vim lib/db/schema.ts
make db-push

# Reset with fresh data
make db-reset  # push + seed

# Open DB GUI
make db-studio
```

### Docker Deployment
```bash
make deploy-docker  # build + up
make docker-logs    # view logs
```

See README.md for complete command list.

---

## 📊 Performance Best Practices

### Server Components by Default
```typescript
// ✅ Default: Server Component
export default async function Page() {
  const data = await getData() // Direct DB access
  return <div>{data}</div>
}

// ❌ Only when needed: Client Component
'use client'
export default function InteractivePage() {
  const [state, setState] = useState()
  return <div onClick={() => setState(...)}>{state}</div>
}
```

### Streaming and Suspense
```typescript
import { Suspense } from 'react'

export default function Page() {
  return (
    <div>
      <Suspense fallback={<Skeleton />}>
        <SlowComponent />
      </Suspense>
    </div>
  )
}
```

### Database Query Optimization
```typescript
// ✅ Include relations (using joins)
const usersWithPosts = await db.query.users.findMany({
  with: { posts: true }
})

// ✅ Select specific fields
const users = await db
  .select({ id: users.id, email: users.email })
  .from(users)

// ✅ Filter and paginate
const recentPosts = await db
  .select()
  .from(posts)
  .where(eq(posts.published, true))
  .orderBy(desc(posts.createdAt))
  .limit(10)

// ✅ Use indexes (create in migration)
// Drizzle automatically creates indexes for unique constraints
// Add custom indexes in schema for frequently queried columns
```

---

## 🧪 Testing Guidelines

### Prisma Seed Data
```typescript
// prisma/seed.ts
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.user.createMany({
    data: [
      { email: 'admin@example.com', name: 'Admin', role: 'ADMIN' },
      { email: 'user@example.com', name: 'User', role: 'USER' }
    ]
  })
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
```

---

## 🚨 Common Issues & Solutions

### Issue: Type errors with Prisma
```bash
# Solution: Regenerate Prisma client
npx prisma generate
```

### Issue: Server Actions not working
```typescript
// Make sure function is marked 'use server'
'use server'  // At top of file

export async function myAction() {
  // ...
}
```

### Issue: Environment variables not loading
```bash
# Check .env file exists
# Restart dev server after .env changes
npm run dev
```

---

## 📚 LLM Prompt Library

### Complete Feature Prompts
```
"Create a complete blog system:
- Post model with title, content, published status
- Author relation to User
- CRUD Server Actions
- Dashboard page with table
- Create/Edit form with rich text editor
- Public blog listing page
- Individual post page"
```

### UI Enhancement Prompts
```
"Enhance the users table:
- Add search by name/email
- Add role filter dropdown
- Add pagination (10 per page)
- Add sort by name, email, created date
- Add bulk delete action"
```

### Database Migration Prompts
```
"Update Product model:
- Add category relation (many-to-one)
- Add images field (string array)
- Add stock field (integer, default 0)
- Add published field (boolean, default false)
- Update existing Server Actions"
```

---

## 🎓 Learning Resources

### Essential Reading
- [Next.js App Router Docs](https://nextjs.org/docs/app)
- [Server Actions Guide](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)
- [Prisma Docs](https://www.prisma.io/docs)
- [shadcn/ui Components](https://ui.shadcn.com)

### When to Use What

**Server Actions vs API Routes:**
- Server Actions: Internal forms, mutations, simple queries
- API Routes: Webhooks, third-party integrations, complex REST needs

**Server Components vs Client Components:**
- Server: Default, data fetching, static content
- Client: Interactivity, browser APIs, state management

---

## 🔧 Template Customization Checklist

When cloning this template for a new project:

### Essential (Must Do)
- [ ] `package.json`: Update name, description, version
- [ ] `.env`: Copy from `.env.example`, set DATABASE_URL and NEXTAUTH_SECRET
- [ ] `lib/db/schema.ts`: Modify models for your business logic
- [ ] `lib/db/seed.ts`: Add project-specific seed data
- [ ] `make setup`: Run complete setup

### Recommended
- [ ] `README.md`: Update project description
- [ ] `components/layouts/sidebar.tsx`: Customize navigation menu
- [ ] `app/(dashboard)/page.tsx`: Update dashboard statistics
- [ ] Remove or keep Posts/Users examples as needed
- [ ] Initialize git: `git init && git add . && git commit -m "Initial commit"`

### Optional
- [ ] `app/layout.tsx`: Update metadata (title, description)
- [ ] `lib/auth.ts`: Add additional auth providers
- [ ] `docker-compose.yml`: Customize service names
- [ ] Branding: Add logo, update colors in `tailwind.config.ts`

---

## 💡 Pro Tips for LLM Collaboration

1. **Be Specific**: Always specify exact file paths and component names
2. **Reference Examples**: "Follow the Posts CRUD pattern" or "Like Users admin-only setup"
3. **Use Makefile**: "After creation, run: make db-push" for clear next steps
4. **Iterate**: Start simple, then ask for enhancements
5. **Validate Schema**: Review Drizzle schema changes before `make db-push`
6. **Test First**: `make check` before committing

---

## ⚠️ Common Issues & Solutions

### TypeScript Error: "Module has no exported member 'db'"
**Solution**: TypeScript server needs refresh. In VS Code: `Cmd+Shift+P` → "TypeScript: Restart TS Server"

### Middleware Warnings about bcrypt/postgres
**Solution**: Normal. Middleware runs in Edge Runtime but actual crypto/DB work happens in Server Actions.

### New Schema Not Reflecting
**Checklist**:
1. Run `make db-push`
2. Restart TypeScript server
3. Check import path: `from '@/lib/db/schema'`

### Docker Container Won't Start
**Solution**: `make docker-logs` to check errors, or `make docker-clean && make docker-up` to reset

---

## 📞 Support & Contribution

### Questions?
- Review this CLAUDE.md first
- Check Next.js/Drizzle ORM docs
- Use specific prompts for LLM assistance
- Reference Posts/Users examples

### Template Updates
```bash
# Check outdated packages
make check-updates

# Update dependencies
make update-deps

# Or manually
npm install drizzle-orm@latest drizzle-kit@latest
npm install next@latest react@latest react-dom@latest
```

---

**Last Updated**: 2026-01-19
**Template Version**: 1.0.0
**Next.js Version**: 14+
**Node Version**: 20+

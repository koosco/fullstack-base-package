# Next.js Fullstack Template

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Drizzle ORM](https://img.shields.io/badge/Drizzle-ORM-C5F74F?logo=drizzle)](https://orm.drizzle.team/)
[![NextAuth.js](https://img.shields.io/badge/NextAuth.js-v5-purple)](https://next-auth.js.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Reusable Next.js fullstack template optimized for rapid MVP development and LLM-assisted coding.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: NextAuth.js v5
- **UI Components**: shadcn/ui (Radix UI + Tailwind CSS)
- **Styling**: Tailwind CSS
- **Deployment**: Docker + Docker Compose

## ✨ Features

- ⚡ **Drizzle ORM**: SQL-like syntax, type-safe, lightweight
- 🔐 **NextAuth.js**: Flexible authentication with JWT
- 🎨 **shadcn/ui**: Beautiful, accessible components
- 🐳 **Docker Ready**: One-command deployment
- 🤖 **LLM Optimized**: Structure designed for AI coding
- 📦 **Ready to Clone**: Start new projects fast

## 📦 What's Included

### Authentication System
- ✅ Login/Register pages with validation
- ✅ JWT-based authentication with NextAuth.js
- ✅ Protected routes with middleware
- ✅ Role-based access control (USER/ADMIN)
- ✅ Session management

### Dashboard
- ✅ Responsive layout with sidebar and header
- ✅ Role-based navigation menu
- ✅ User profile display
- ✅ Statistics and overview page

### Posts CRUD (Complete Example)
- ✅ Create, Read, Update, Delete operations
- ✅ List view with table
- ✅ Reusable form component
- ✅ Published/Draft toggle
- ✅ Author relationship
- ✅ Server Actions pattern

### Users Management (Admin Only)
- ✅ View all users
- ✅ Create new users
- ✅ Toggle user roles (USER/ADMIN)
- ✅ Delete users with safety checks
- ✅ Admin-only access control

### Settings Page
- ✅ Profile information display
- ✅ Password change structure
- ✅ Account preferences placeholder

### Reusable Components
- ✅ Form components with validation
- ✅ Data tables with actions
- ✅ Dialog confirmations
- ✅ shadcn/ui components integrated

## 📋 Prerequisites

- Node.js 20+
- Docker & Docker Compose (for deployment)
- PostgreSQL (for local development)

## 🛠️ Quick Start

### Option 1: Using Makefile (Recommended)

```bash
# Clone and setup
git clone <your-repo> my-new-project
cd my-new-project

# Complete setup (install + env + database + seed)
make setup

# Start development
make dev
```

Open [http://localhost:3000](http://localhost:3000)

### Option 2: Manual Setup

```bash
# Clone and install
git clone <your-repo> my-new-project
cd my-new-project
npm install

# Environment setup
cp .env.example .env
# Edit .env with your database credentials

# Database setup
npm run db:push
npm run db:seed

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🐳 Docker Deployment

### Using Makefile

```bash
# Start services
make docker-up

# View logs
make docker-logs

# Stop services
make docker-down

# Rebuild and deploy
make deploy-docker
```

### Using Docker Compose

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## 📝 Makefile Commands

### 🚀 Most Used

```bash
make help          # Show all available commands
make setup         # Complete project setup
make dev           # Start development server
make build         # Build for production
make docker-up     # Start Docker services
```

### 📦 Setup & Installation

```bash
make install       # Install dependencies
make setup-env     # Create .env from .env.example
make setup         # Complete setup (install + env + db)
```

### 🔧 Development

```bash
make dev           # Start development server
make build         # Build for production
make start         # Start production server
make clean         # Clean build artifacts
make clean-all     # Clean everything including database
```

### ✅ Code Quality

```bash
make lint          # Run ESLint
make lint-fix      # Run ESLint with auto-fix
make type-check    # Run TypeScript type checking
make format        # Format code with Prettier
make check         # Run all checks (lint + type-check)
```

### 🗄️ Database

```bash
make db-generate   # Generate Drizzle migrations
make db-push       # Push schema to database
make db-studio     # Open Drizzle Studio
make db-seed       # Seed database with sample data
make db-setup      # Setup database (push)
make db-reset      # Reset database (push + seed)
```

### 🐳 Docker

```bash
make docker-up     # Start Docker services
make docker-down   # Stop Docker services
make docker-logs   # View Docker logs
make docker-build  # Build Docker images
make docker-restart # Restart Docker services
make docker-clean  # Remove containers and volumes
make docker-shell  # Open shell in app container
```

### 🛠️ Utilities

```bash
make new-component name=MyComponent  # Create new component
make new-action name=myAction        # Create new server action
make update-deps                     # Update dependencies
make check-updates                   # Check for outdated packages
make info                            # Display project information
make version                         # Display installed versions
```

## 📝 npm Scripts

If you prefer npm commands over Makefile:

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - TypeScript type checking
- `npm run db:generate` - Generate Drizzle migrations
- `npm run db:push` - Push schema to database
- `npm run db:studio` - Open Drizzle Studio (GUI)
- `npm run db:seed` - Seed database with sample data

## 📁 Project Structure

```
├── app/                    # Next.js App Router
│   ├── actions/           # Server Actions
│   ├── api/              # API Routes
│   ├── (auth)/           # Auth routes (login, register)
│   ├── (dashboard)/      # Protected routes
│   └── layout.tsx
├── components/
│   └── ui/               # shadcn/ui components
├── lib/
│   ├── db/              # Drizzle ORM
│   │   ├── schema.ts    # Database schema
│   │   ├── index.ts     # DB client
│   │   └── seed.ts      # Seed data
│   ├── auth.ts          # NextAuth config
│   └── utils.ts         # Utilities
├── types/               # TypeScript types
├── public/              # Static assets
├── drizzle/             # Migrations
├── docker-compose.yml   # Docker config
└── CLAUDE.md           # LLM collaboration guide

```

## 🔑 Default Credentials

After seeding:
- **Admin**: `admin@example.com` / `admin123`
- **User**: `user@example.com` / `admin123`

## 📖 LLM Collaboration

See [CLAUDE.md](./CLAUDE.md) for detailed guidelines on:
- Effective prompting patterns
- Code conventions
- Common workflows
- Best practices

## 🔄 Creating New Projects

1. Clone this template
2. Update `package.json` name and description
3. Create new `.env` from `.env.example`
4. Customize `lib/db/schema.ts` models
5. Run database setup
6. Start coding!

## 📚 Documentation

- [Next.js Docs](https://nextjs.org/docs)
- [Drizzle ORM Docs](https://orm.drizzle.team)
- [NextAuth.js Docs](https://next-auth.js.org)
- [shadcn/ui Docs](https://ui.shadcn.com)

## 📄 License

MIT

---

**Built with ❤️ for rapid MVP development**

import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="max-w-5xl w-full items-center justify-between text-center">
        <h1 className="text-4xl font-bold mb-4">
          Next.js Fullstack Template
        </h1>
        <p className="text-xl text-muted-foreground mb-8">
          Drizzle ORM + NextAuth.js + shadcn/ui + TypeScript
        </p>

        <div className="flex gap-4 justify-center">
          <Button asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/register">Register</Link>
          </Button>
        </div>

        <div className="mt-12 grid text-left gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="p-6 rounded-lg border">
            <h3 className="font-semibold mb-2">⚡ Drizzle ORM</h3>
            <p className="text-sm text-muted-foreground">
              SQL-like syntax, type-safe, lightweight database ORM
            </p>
          </div>

          <div className="p-6 rounded-lg border">
            <h3 className="font-semibold mb-2">🔐 NextAuth.js</h3>
            <p className="text-sm text-muted-foreground">
              Flexible authentication with JWT sessions
            </p>
          </div>

          <div className="p-6 rounded-lg border">
            <h3 className="font-semibold mb-2">🎨 shadcn/ui</h3>
            <p className="text-sm text-muted-foreground">
              Beautiful, accessible components built with Radix UI
            </p>
          </div>

          <div className="p-6 rounded-lg border">
            <h3 className="font-semibold mb-2">🐳 Docker Ready</h3>
            <p className="text-sm text-muted-foreground">
              One-command deployment with Docker Compose
            </p>
          </div>

          <div className="p-6 rounded-lg border">
            <h3 className="font-semibold mb-2">🤖 LLM Optimized</h3>
            <p className="text-sm text-muted-foreground">
              Structure designed for AI-assisted development
            </p>
          </div>

          <div className="p-6 rounded-lg border">
            <h3 className="font-semibold mb-2">📦 Ready to Clone</h3>
            <p className="text-sm text-muted-foreground">
              Start new projects in minutes, not hours
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}

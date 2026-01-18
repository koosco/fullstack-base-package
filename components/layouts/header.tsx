'use client'

import { logout } from '@/app/actions/auth'
import { Button } from '@/components/ui/button'
import { LogOut, User } from 'lucide-react'

interface HeaderProps {
  user: {
    name?: string | null
    email?: string | null
    role?: string
  }
}

export function Header({ user }: HeaderProps) {
  async function handleLogout() {
    await logout()
    window.location.href = '/login'
  }

  return (
    <header className="flex h-16 items-center justify-between border-b px-6 bg-background">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold">Welcome back, {user.name || 'User'}!</h2>
        {user.role === 'ADMIN' && (
          <span className="rounded-full bg-primary px-2 py-1 text-xs text-primary-foreground">
            Admin
          </span>
        )}
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <User className="h-4 w-4" />
          <span>{user.email}</span>
        </div>
        <Button variant="outline" size="sm" onClick={handleLogout}>
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>
    </header>
  )
}

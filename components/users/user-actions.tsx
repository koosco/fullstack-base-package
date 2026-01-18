'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { deleteUser, updateUserRole } from '@/app/actions/users'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Trash2, Shield, User } from 'lucide-react'

interface UserActionsProps {
  user: {
    id: number
    name: string | null
    email: string
    role: string
  }
}

export function UserActions({ user }: UserActionsProps) {
  const router = useRouter()
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleDelete() {
    setLoading(true)
    const result = await deleteUser(user.id)

    if (result.success) {
      setDeleteOpen(false)
      router.refresh()
    } else {
      alert(result.error)
      setLoading(false)
    }
  }

  async function handleToggleRole() {
    setLoading(true)
    const newRole = user.role === 'ADMIN' ? 'USER' : 'ADMIN'
    const result = await updateUserRole(user.id, newRole)

    if (result.success) {
      router.refresh()
    } else {
      alert(result.error)
    }
    setLoading(false)
  }

  return (
    <div className="flex items-center justify-end gap-2">
      <Button
        variant="ghost"
        size="sm"
        onClick={handleToggleRole}
        disabled={loading}
        title={user.role === 'ADMIN' ? 'Remove admin' : 'Make admin'}
      >
        {user.role === 'ADMIN' ? (
          <User className="h-4 w-4" />
        ) : (
          <Shield className="h-4 w-4" />
        )}
      </Button>
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogTrigger asChild>
          <Button variant="ghost" size="sm">
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete User</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete {user.name || user.email}? This action
              cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteOpen(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={loading}
            >
              {loading ? 'Deleting...' : 'Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { deletePost, togglePublished } from '@/app/actions/posts'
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
import { Edit, Trash2, Eye, EyeOff } from 'lucide-react'

interface PostActionsProps {
  post: {
    id: number
    title: string
    published: boolean
  }
}

export function PostActions({ post }: PostActionsProps) {
  const router = useRouter()
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleDelete() {
    setLoading(true)
    const result = await deletePost(post.id)

    if (result.success) {
      setDeleteOpen(false)
      router.refresh()
    } else {
      alert(result.error)
      setLoading(false)
    }
  }

  async function handleTogglePublished() {
    setLoading(true)
    const result = await togglePublished(post.id)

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
        onClick={handleTogglePublished}
        disabled={loading}
      >
        {post.published ? (
          <EyeOff className="h-4 w-4" />
        ) : (
          <Eye className="h-4 w-4" />
        )}
      </Button>
      <Button variant="ghost" size="sm" asChild>
        <Link href={`/dashboard/posts/${post.id}/edit`}>
          <Edit className="h-4 w-4" />
        </Link>
      </Button>
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogTrigger asChild>
          <Button variant="ghost" size="sm">
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Post</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{post.title}"? This action cannot be
              undone.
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

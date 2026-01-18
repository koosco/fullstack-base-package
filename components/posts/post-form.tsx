'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

interface PostFormProps {
  action: (formData: FormData) => Promise<{ success: boolean; error?: string }>
  initialData?: {
    title: string
    content: string | null
    published: boolean
  }
  submitLabel?: string
}

export function PostForm({ action, initialData, submitLabel = 'Save' }: PostFormProps) {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [published, setPublished] = useState(initialData?.published ?? false)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setError('')

    // Add published status to form data
    formData.set('published', published.toString())

    const result = await action(formData)

    if (result.success) {
      router.push('/dashboard/posts')
      router.refresh()
    } else {
      setError(result.error || 'An error occurred')
      setLoading(false)
    }
  }

  return (
    <form action={handleSubmit}>
      <Card>
        <CardHeader>
          <CardTitle>{initialData ? 'Edit Post' : 'Create Post'}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
              {error}
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              name="title"
              defaultValue={initialData?.title}
              placeholder="Enter post title"
              required
              disabled={loading}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              name="content"
              defaultValue={initialData?.content || ''}
              placeholder="Enter post content"
              rows={10}
              disabled={loading}
            />
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="published"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              disabled={loading}
              className="h-4 w-4 rounded border-gray-300"
            />
            <Label htmlFor="published" className="cursor-pointer">
              Publish immediately
            </Label>
          </div>
        </CardContent>
        <CardFooter className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? 'Saving...' : submitLabel}
          </Button>
        </CardFooter>
      </Card>
    </form>
  )
}

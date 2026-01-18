'use server'

import { revalidatePath } from 'next/cache'
import { db } from '@/lib/db'
import { posts } from '@/lib/db/schema'
import { eq, desc } from 'drizzle-orm'
import { auth } from '@/lib/auth'
import { z } from 'zod'

const postSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title is too long'),
  content: z.string().optional(),
  published: z.boolean().default(false),
})

export async function getPosts() {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  return await db
    .select({
      id: posts.id,
      title: posts.title,
      content: posts.content,
      published: posts.published,
      createdAt: posts.createdAt,
      authorId: posts.authorId,
    })
    .from(posts)
    .where(eq(posts.authorId, Number(session.user.id)))
    .orderBy(desc(posts.createdAt))
}

export async function getPost(id: number) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const [post] = await db
    .select()
    .from(posts)
    .where(eq(posts.id, id))
    .limit(1)

  if (!post || post.authorId !== Number(session.user.id)) {
    throw new Error('Post not found or unauthorized')
  }

  return post
}

export async function createPost(formData: FormData) {
  const session = await auth()
  if (!session?.user) {
    return { success: false, error: 'Unauthorized' }
  }

  try {
    const data = {
      title: formData.get('title') as string,
      content: formData.get('content') as string,
      published: formData.get('published') === 'true',
    }

    const validated = postSchema.parse(data)

    await db.insert(posts).values({
      ...validated,
      authorId: Number(session.user.id),
    })

    revalidatePath('/dashboard/posts')
    return { success: true }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors[0].message }
    }
    return { success: false, error: 'Failed to create post' }
  }
}

export async function updatePost(id: number, formData: FormData) {
  const session = await auth()
  if (!session?.user) {
    return { success: false, error: 'Unauthorized' }
  }

  try {
    // Check ownership
    const [existing] = await db
      .select()
      .from(posts)
      .where(eq(posts.id, id))
      .limit(1)

    if (!existing || existing.authorId !== Number(session.user.id)) {
      return { success: false, error: 'Post not found or unauthorized' }
    }

    const data = {
      title: formData.get('title') as string,
      content: formData.get('content') as string,
      published: formData.get('published') === 'true',
    }

    const validated = postSchema.parse(data)

    await db
      .update(posts)
      .set({
        ...validated,
        updatedAt: new Date(),
      })
      .where(eq(posts.id, id))

    revalidatePath('/dashboard/posts')
    return { success: true }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors[0].message }
    }
    return { success: false, error: 'Failed to update post' }
  }
}

export async function deletePost(id: number) {
  const session = await auth()
  if (!session?.user) {
    return { success: false, error: 'Unauthorized' }
  }

  try {
    // Check ownership
    const [existing] = await db
      .select()
      .from(posts)
      .where(eq(posts.id, id))
      .limit(1)

    if (!existing || existing.authorId !== Number(session.user.id)) {
      return { success: false, error: 'Post not found or unauthorized' }
    }

    await db.delete(posts).where(eq(posts.id, id))

    revalidatePath('/dashboard/posts')
    return { success: true }
  } catch (error) {
    return { success: false, error: 'Failed to delete post' }
  }
}

export async function togglePublished(id: number) {
  const session = await auth()
  if (!session?.user) {
    return { success: false, error: 'Unauthorized' }
  }

  try {
    const [existing] = await db
      .select()
      .from(posts)
      .where(eq(posts.id, id))
      .limit(1)

    if (!existing || existing.authorId !== Number(session.user.id)) {
      return { success: false, error: 'Post not found or unauthorized' }
    }

    await db
      .update(posts)
      .set({
        published: !existing.published,
        updatedAt: new Date(),
      })
      .where(eq(posts.id, id))

    revalidatePath('/dashboard/posts')
    return { success: true }
  } catch (error) {
    return { success: false, error: 'Failed to toggle published status' }
  }
}

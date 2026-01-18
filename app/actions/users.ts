'use server'

import { revalidatePath } from 'next/cache'
import { db } from '@/lib/db'
import { users } from '@/lib/db/schema'
import { eq, desc } from 'drizzle-orm'
import { auth } from '@/lib/auth'
import bcrypt from 'bcryptjs'
import { z } from 'zod'

const userSchema = z.object({
  email: z.string().email('Invalid email'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  role: z.enum(['USER', 'ADMIN']),
})

export async function getUsers() {
  const session = await auth()
  if (!session?.user || session.user.role !== 'ADMIN') {
    throw new Error('Unauthorized')
  }

  return await db
    .select({
      id: users.id,
      email: users.email,
      name: users.name,
      role: users.role,
      createdAt: users.createdAt,
    })
    .from(users)
    .orderBy(desc(users.createdAt))
}

export async function deleteUser(id: number) {
  const session = await auth()
  if (!session?.user || session.user.role !== 'ADMIN') {
    return { success: false, error: 'Unauthorized' }
  }

  // Prevent self-deletion
  if (Number(session.user.id) === id) {
    return { success: false, error: 'Cannot delete your own account' }
  }

  try {
    await db.delete(users).where(eq(users.id, id))
    revalidatePath('/dashboard/users')
    return { success: true }
  } catch (error) {
    return { success: false, error: 'Failed to delete user' }
  }
}

export async function updateUserRole(id: number, role: 'USER' | 'ADMIN') {
  const session = await auth()
  if (!session?.user || session.user.role !== 'ADMIN') {
    return { success: false, error: 'Unauthorized' }
  }

  // Prevent self-demotion
  if (Number(session.user.id) === id && role !== 'ADMIN') {
    return { success: false, error: 'Cannot remove your own admin role' }
  }

  try {
    await db
      .update(users)
      .set({ role, updatedAt: new Date() })
      .where(eq(users.id, id))

    revalidatePath('/dashboard/users')
    return { success: true }
  } catch (error) {
    return { success: false, error: 'Failed to update user role' }
  }
}

export async function createUser(formData: FormData) {
  const session = await auth()
  if (!session?.user || session.user.role !== 'ADMIN') {
    return { success: false, error: 'Unauthorized' }
  }

  try {
    const data = {
      email: formData.get('email') as string,
      name: formData.get('name') as string,
      role: formData.get('role') as 'USER' | 'ADMIN',
    }

    const validated = userSchema.parse(data)

    // Check if email exists
    const [existing] = await db
      .select()
      .from(users)
      .where(eq(users.email, validated.email))
      .limit(1)

    if (existing) {
      return { success: false, error: 'Email already exists' }
    }

    // Create user with default password
    const hashedPassword = await bcrypt.hash('password123', 10)

    await db.insert(users).values({
      ...validated,
      password: hashedPassword,
    })

    revalidatePath('/dashboard/users')
    return { success: true }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors[0].message }
    }
    return { success: false, error: 'Failed to create user' }
  }
}

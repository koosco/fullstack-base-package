import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { users, posts } from '@/lib/db/schema'
import { eq, count } from 'drizzle-orm'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, Users } from 'lucide-react'

export default async function DashboardPage() {
  const session = await auth()

  // Get user's post count
  const [userPostsCount] = await db
    .select({ count: count() })
    .from(posts)
    .where(eq(posts.authorId, Number(session!.user.id)))

  // Get total posts count
  const [totalPostsCount] = await db.select({ count: count() }).from(posts)

  // Get total users count (admin only)
  let totalUsersCount = null
  if (session?.user.role === 'ADMIN') {
    const [usersCount] = await db.select({ count: count() }).from(users)
    totalUsersCount = usersCount.count
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your account and activities
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Posts</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userPostsCount.count}</div>
            <p className="text-xs text-muted-foreground">
              Posts you have created
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPostsCount.count}</div>
            <p className="text-xs text-muted-foreground">
              All posts in the system
            </p>
          </CardContent>
        </Card>

        {totalUsersCount !== null && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalUsersCount}</div>
              <p className="text-xs text-muted-foreground">
                Registered users
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Start</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-muted-foreground">
            Welcome to your dashboard! Here are some quick actions:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
            <li>Create your first post in the Posts section</li>
            <li>Update your profile in Settings</li>
            {session?.user.role === 'ADMIN' && (
              <li>Manage users in the Users section</li>
            )}
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}

import { createPost } from '@/app/actions/posts'
import { PostForm } from '@/components/posts/post-form'

export default function NewPostPage() {
  return (
    <div className="max-w-2xl">
      <PostForm action={createPost} submitLabel="Create Post" />
    </div>
  )
}

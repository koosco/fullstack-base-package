import { getPost, updatePost } from '@/app/actions/posts'
import { PostForm } from '@/components/posts/post-form'
import { notFound } from 'next/navigation'

export default async function EditPostPage({
  params,
}: {
  params: { id: string }
}) {
  const id = parseInt(params.id)

  if (isNaN(id)) {
    notFound()
  }

  let post
  try {
    post = await getPost(id)
  } catch (error) {
    notFound()
  }

  return (
    <div className="max-w-2xl">
      <PostForm
        action={updatePost.bind(null, id)}
        initialData={post}
        submitLabel="Update Post"
      />
    </div>
  )
}

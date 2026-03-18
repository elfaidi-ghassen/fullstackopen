import blogs from '../services/blogs'
import blogService from '../services/blogs'
import { useNotification } from './useNotification'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

export const useBlogs = () => {
  const notification = useNotification()
  const queryClient = useQueryClient()
  const result = useQuery({
    queryKey: ['blogs'],
    queryFn: async () => {
      const blogs = await blogService.getAll()
      return blogs.sort((a, b) => b.likes - a.likes)
    },
    retry: 1,
  })
  const newBlogMutation = useMutation({
    mutationFn: blogService.create,
    onSuccess: (_, blog) => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
      notification.success(`a new blog ${blog.title} ${blog.author} added`)
    },
    onError: () => {
      notification.error('there was an error while creating a new blog')
    },
  })

  const deleteBlogMutation = useMutation({
    mutationFn: blogs.deleteById,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    },
    onError: () => {
      notification.error('there was an error while deleting the blog')
    },
  })
  const updateBlogMutation = useMutation({
    mutationFn: ({ id, content }) => blogs.update(id, content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    },
    onError: () => {
      notification.error('there was an error while updating the blog')
    },
  })

  async function onAddBlog(blogObject) {
    newBlogMutation.mutate(blogObject)
  }

  async function handleDeleteOf(blogToDelete) {
    let response = window.confirm(
      `Removing ${blogToDelete.title} by ${blogToDelete.author}`,
    )
    if (!response) return
    deleteBlogMutation.mutate(blogToDelete.id)
  }

  // there is a huge concurrency issue here...
  async function likeBlog(likedBlog) {
    const newBlog = incrementedLike(likedBlog)
    updateBlogMutation.mutate({ id: newBlog.id, content: newBlog })
  }

  function incrementedLike(blog) {
    return {
      ...blog,
      likes: (blog.likes || 0) + 1,
      user: blog.user.id,
    }
  }

  return {
    value: result.isLoading ? [] : result.data,
    onAddBlog,
    handleDeleteOf,
    likeBlog,
  }
}

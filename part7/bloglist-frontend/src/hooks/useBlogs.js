import { useContext, useEffect } from 'react'
import BlogsContext, {
  addBlog,
  deleteBlog,
  setBlogs,
  sortBlogsByLikes,
  updateBlog,
} from '../contexts/blogsContext'
import blogService from '../services/blogs'
import { useNotification } from './useNotification'

export const useBlogs = () => {
  const { blogs, dispatchBlogs } = useContext(BlogsContext)
  const notification = useNotification()
  const loadBlogs = async () => {
    const blogs = await blogService.getAll()
    dispatchBlogs(setBlogs(blogs.sort((a, b) => b.likes - a.likes)))
    dispatchBlogs(sortBlogsByLikes())
  }
  useEffect(() => {
    loadBlogs()
  }, [])

  async function onAddBlog(blogObject) {
    const createdBlog = await blogService.create(blogObject)
    try {
      dispatchBlogs(addBlog(createdBlog))
      dispatchBlogs(sortBlogsByLikes())
      notification.success(
        `a new blog ${createdBlog.title} ${createdBlog.author} added`,
      )
    } catch (error) {
      notification.error('there was an error while creating a new blog')
    }
  }

  async function handleDeleteOf(blogToDelete) {
    let response = window.confirm(
      `Removing ${blogToDelete.title} by ${blogToDelete.author}`,
    )
    if (!response) return
    await blogService.deleteById(blogToDelete.id)
    dispatchBlogs(deleteBlog(blogToDelete.id))
  }
  // there is a huge concurrency issue here...
  async function likeBlog(likedBlog) {
    const newBlog = incrementedLike(likedBlog)
    let updatedBlog = await blogService.update(likedBlog.id, newBlog)
    dispatchBlogs(updateBlog(updatedBlog))
    dispatchBlogs(sortBlogsByLikes())
  }

  function incrementedLike(blog) {
    return {
      ...blog,
      likes: (blog.likes || 0) + 1,
      user: blog.user.id,
    }
  }

  return {
    value: blogs,
    loadBlogs,
    onAddBlog,
    handleDeleteOf,
    likeBlog,
  }
}

import { createSlice } from '@reduxjs/toolkit'
import blogService from '../services/blogs'
import { setError, setSuccess } from './notificationReducer'
const initialState = []
const blogSlice = createSlice({
  name: 'blogs',
  initialState,
  reducers: {
    setBlogs(state, { payload }) {
      return payload
    },
    addBlog(state, { payload }) {
      return state.concat(payload).sort(byLikesDesc)
    },
  },
})
const { setBlogs, addBlog } = blogSlice.actions
const loadBlogs = () => {
  return async (dispatch) => {
    const blogs = await blogService.getAll()
    dispatch(setBlogs(blogs.sort(byLikesDesc)))
  }
}

const createNewBlog = (blog) => {
  return async (dispatch) => {
    try {
      const createdBlog = await blogService.create(blog)
      dispatch(addBlog(createdBlog))
      dispatch(
        setSuccess(
          `a new blog ${createdBlog.title} ${createdBlog.author} added`,
        ),
      )
    } catch (error) {
      dispatch(setError('there was an error while creating a new blog'))
    }
  }
}

const incrementLikesOf = (blog) => {
  return async (dispatch, getState) => {
    const newBlog = incrementedLike(blog)
    let updatedBlog = await blogService.update(blog.id, newBlog)
    let blogs = getState().blogs
    dispatch(
      setBlogs(blogs.map(replace(blog).by(updatedBlog)).sort(byLikesDesc)),
    )
  }
}

const deleteBlog = (blogToDelete) => {
  return async (dispatch, getState) => {
    await blogService.deleteById(blogToDelete.id)
    let blogs = getState().blogs
    dispatch(setBlogs(blogs.filter((blog) => blog.id !== blogToDelete.id)))
  }
}

// Helpers
const byLikesDesc = (a, b) => b.likes - a.likes
function incrementedLike(blog) {
  return {
    ...blog,
    likes: (blog.likes || 0) + 1,
    user: blog.user.id,
  }
}
function replace(blogToReplace) {
  return {
    by: function (updatedBlog) {
      return (blog) => (blog.id === blogToReplace.id ? updatedBlog : blog)
    },
  }
}

// Exports
export { loadBlogs, createNewBlog, incrementLikesOf, deleteBlog }
export default blogSlice.reducer

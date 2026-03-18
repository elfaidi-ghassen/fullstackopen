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

const deleteBlog = (blogToDelete) => {
  return async (dispatch, getState) => {
    await blogService.deleteById(blogToDelete.id)
    let blogs = getState().blogs
    dispatch(setBlogs(blogs.filter((blog) => blog.id !== blogToDelete.id)))
  }
}
const byLikesDesc = (a, b) => b.likes - a.likes

// Exports
export { loadBlogs, createNewBlog, deleteBlog }
export default blogSlice.reducer

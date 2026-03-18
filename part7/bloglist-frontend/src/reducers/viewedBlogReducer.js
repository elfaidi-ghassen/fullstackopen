import { createSlice } from '@reduxjs/toolkit'
import blogService from '../services/blogs'

const initialState = null
const blogSlice = createSlice({
  name: 'viewdBlog',
  initialState,
  reducers: {
    setBlog(state, { payload }) {
      return payload
    },
  },
})
const { setBlog } = blogSlice.actions
const loadBlogById = (id) => {
  return async (dispatch) => {
    const user = await blogService.getById(id)
    dispatch(setBlog(user))
  }
}

const incrementLikesOf = (blog) => {
  return async (dispatch) => {
    const newBlog = incrementedLike(blog)
    let updatedBlog = await blogService.update(blog.id, newBlog)
    dispatch(setBlog(updatedBlog))
  }
}
const addComment = (blog, comment) => {
  return async (dispatch) => {
    const updatedComments = blog.comments.concat(comment)
    const newBlog = { ...blog, user: blog.user.id, comments: updatedComments }
    let updatedBlog = await blogService.update(blog.id, newBlog)
    dispatch(setBlog(updatedBlog))
  }
}

// Helpers
function incrementedLike(blog) {
  return {
    ...blog,
    likes: (blog.likes || 0) + 1,
    user: blog.user.id,
  }
}

// Exports
export { loadBlogById, incrementLikesOf, addComment }
export default blogSlice.reducer

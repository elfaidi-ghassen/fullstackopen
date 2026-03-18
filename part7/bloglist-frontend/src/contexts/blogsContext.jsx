import { createContext, useReducer } from 'react'

const BlogsContext = createContext()

// (state: [array of blog], action: {type, payload}) => state: [array of blog]
const BlogsReducer = (state, action) => {
  switch (action.type) {
    case 'setBlogs':
      return action.payload
    case 'addBlog':
      return state.concat(action.payload)
    case 'sortBlogsByLikes':
      return state.sort((a, b) => b.likes - a.likes)
    case 'deleteBlog':
      return state.filter((blog) => blog.id !== action.payload)
    case 'updateBlog':
      return state.map((blog) =>
        blog.id === action.payload.id ? action.payload : blog,
      )
    default:
      return state
  }
}

export const BlogsContextProvider = (props) => {
  const [blogs, dispatchBlogs] = useReducer(BlogsReducer, [])
  return (
    <BlogsContext.Provider value={{ blogs, dispatchBlogs }}>
      {props.children}
    </BlogsContext.Provider>
  )
}

export const setBlogs = (blogs) => {
  return {
    type: 'setBlogs',
    payload: blogs,
  }
}
export const addBlog = (blog) => {
  return {
    type: 'addBlog',
    payload: blog,
  }
}
export const sortBlogsByLikes = () => {
  return {
    type: 'sortBlogsByLikes',
  }
}
export const deleteBlog = (id) => {
  return {
    type: 'deleteBlog',
    payload: id,
  }
}
export const updateBlog = (updatedBlog) => {
  return {
    type: 'updateBlog',
    payload: updatedBlog,
  }
}

export default BlogsContext

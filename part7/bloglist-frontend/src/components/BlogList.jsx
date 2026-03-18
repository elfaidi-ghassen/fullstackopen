import { useDispatch, useSelector } from 'react-redux'
import Blog from './Blog'
import { incrementLikesOf, deleteBlog } from '../reducers/blogsReducer'

const BlogList = () => {
  const dispatch = useDispatch()
  const blogs = useSelector((state) => state.blogs)
  const currentUser = useSelector((state) => state.currentUser)
  return blogs.map((blog) => (
    <Blog
      key={blog.id}
      blog={blog}
      displayRemoveButton={blog.user.username === currentUser.username}
      onDelete={() => handleDeleteOf(blog)}
      onLike={() => handleLike(blog)}
    />
  ))

  function handleLike(blog) {
    dispatch(incrementLikesOf(blog))
  }

  function handleDeleteOf(blogToDelete) {
    let response = window.confirm(
      `Removing ${blogToDelete.title} by ${blogToDelete.author}`,
    )
    if (!response) return

    dispatch(deleteBlog(blogToDelete))
  }
}

export default BlogList

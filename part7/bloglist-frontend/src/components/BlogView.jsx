import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { incrementLikesOf, loadBlogById } from '../reducers/viewedBlogReducer'
import { deleteBlog } from '../reducers/blogsReducer'
import Blog from './Blog'
const BlogView = () => {
  const blog = useSelector((state) => state.viewedBlog)
  const dispatch = useDispatch()
  const id = useParams().id
  useEffect(() => {
    dispatch(loadBlogById(id))
  }, [id, dispatch])
  // const currentUser = useSelector((state) => state.currentUser)

  return (
    blog && (
      <Blog
        key={blog.id}
        blog={blog}
        // displayRemoveButton={blog.user.username === currentUser.username}
        // onDelete={() => handleDeleteOf(blog)}
        onLike={() => handleLike(blog)}
      />
    )
  )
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

export default BlogView

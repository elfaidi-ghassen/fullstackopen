import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { loadUserById } from '../reducers/userReducer'

const UserView = () => {
  const user = useSelector((state) => state.viewedUser)
  const dispatch = useDispatch()
  const id = useParams().id
  useEffect(() => {
    dispatch(loadUserById(id))
  }, [id, dispatch])
  return (
    user && (
      <>
        <h2>{user.name}</h2>
        <h4>added blogs</h4>
        <ul>
          {user.blogs.map((blog) => {
            return <li key={blog.id}>{blog.title}</li>
          })}
        </ul>
      </>
    )
  )
}

export default UserView

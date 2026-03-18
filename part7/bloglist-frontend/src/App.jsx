import Blog from './components/Blog'
import Notification from './components/Notification'
import LoginForm from './components/LoginForm'
import CreateNewForm from './components/CreateNewForm'
import Toggleable from './components/Toggleable'
import { useBlogs } from './hooks/useBlogs'
import useCurrentUser from './hooks/useCurrentUser'

const App = () => {
  const blogs = useBlogs()
  const currentUser = useCurrentUser()
  return (
    <>
      <Notification />
      {!currentUser.value ? (
        <LoginForm />
      ) : (
        <div>
          <h2>blogs</h2>
          <p>
            {currentUser.value.name} is logged in
            <button type="button" onClick={currentUser.logoutHandler}>
              logout
            </button>
          </p>

          <Toggleable button1Label="create new blog">
            <h3>create new</h3>
            <CreateNewForm addBlog={blogs.onAddBlog} />
          </Toggleable>

          {blogs.value.map((blog) => (
            <Blog
              key={blog.id}
              blog={blog}
              displayRemoveButton={
                blog.user.username === currentUser.value.username
              }
              handleDeleteOf={blogs.handleDeleteOf}
              likeBlog={blogs.likeBlog}
            />
          ))}
        </div>
      )}
    </>
  )
}

export default App

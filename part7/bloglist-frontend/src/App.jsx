import { useEffect } from 'react'
import blogService from './services/blogs'
import loginService from './services/login'
import Notification from './components/Notification'
import LoginForm from './components/LoginForm'
import CreateNewForm from './components/CreateNewForm'
import Toggleable from './components/Toggleable'
import { useDispatch, useSelector } from 'react-redux'
import { setSuccess, setError } from './reducers/notificationReducer'
import { loadBlogs } from './reducers/blogsReducer'
import BlogList from './components/BlogList'
import useField from './hooks/useField'
import { setUser } from './reducers/currentUserReducer'

const App = () => {
  const username = useField('text')
  const password = useField('password')
  const dispatch = useDispatch()
  const currentUser = useSelector((state) => state.currentUser)

  useEffect(() => {
    dispatch(loadBlogs())
  }, [])
  useEffect(() => loadUserFrom(window.localStorage), [])
  return (
    <>
      <Notification />
      {!currentUser ? (
        <LoginForm
          loginHandler={loginHandler}
          username={username}
          password={password}
        />
      ) : (
        <div>
          <h2>blogs</h2>
          <p>
            {currentUser.name} is logged in
            <button type="button" onClick={logoutHandler}>
              logout
            </button>
          </p>

          <Toggleable button1Label="create new blog">
            <h3>create new</h3>
            <CreateNewForm />
          </Toggleable>
          <BlogList />
        </div>
      )}
    </>
  )

  function loadUserFrom(source) {
    const userJSON = source.getItem('currentUser')
    if (userJSON) {
      const user = JSON.parse(userJSON)
      dispatch(setUser(user))
      blogService.setToken(user.token)
    }
  }

  async function loginHandler(event) {
    event.preventDefault()
    try {
      const user = await loginService.login({
        username: username.options.value,
        password: password.options.value,
      })
      dispatch(setUser(user))
      blogService.setToken(user.token)
      window.localStorage.setItem('currentUser', JSON.stringify(user))
      username.clear()
      password.clear()
      dispatch(setSuccess('Logged in successfully'))
    } catch (error) {
      dispatch(setError(error.response.data.error))
    }
  }
  function logoutHandler(event) {
    window.localStorage.removeItem('currentUser')
    dispatch(setUser(null))
  }
}

export default App

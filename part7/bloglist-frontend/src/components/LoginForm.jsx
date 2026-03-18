import useField from '../hooks/useField'
import loginService from '../services/login'
import blogService from '../services/blogs'
import { useDispatch } from 'react-redux'
import { setUser } from '../reducers/currentUserReducer'
import { setError, setSuccess } from '../reducers/notificationReducer'

const LoginForm = () => {
  const username = useField('text')
  const password = useField('password')
  const dispatch = useDispatch()

  return (
    <>
      <h2>log in to application</h2>
      <form onSubmit={loginHandler}>
        <div>
          <label>
            username
            <input {...username.options} />
          </label>
        </div>
        <div>
          <label>
            password
            <input {...password.options} />
          </label>
        </div>
        <button type="submit">login</button>
      </form>
    </>
  )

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
}

export default LoginForm

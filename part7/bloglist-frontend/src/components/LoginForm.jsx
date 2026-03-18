import { useContext } from 'react'
import UserContext, { setUser } from '../contexts/userContext'
import useField from '../hooks/useField'
import loginService from '../services/login'
import blogService from '../services/blogs'
import { useNotification } from '../hooks/useNotification'

const LoginForm = () => {
  const username = useField('text')
  const password = useField('text')
  const { dispatchCurrentUser } = useContext(UserContext)
  const notification = useNotification()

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
      dispatchCurrentUser(setUser(user))
      blogService.setToken(user.token)
      window.localStorage.setItem('currentUser', JSON.stringify(user))
      username.clear()
      password.clear()
      notification.success('Logged in successfully')
    } catch (error) {
      notification.error(error.response.data.error)
    }
  }
}

export default LoginForm

import useField from '../hooks/useField'
import loginService from '../services/login'
import blogService from '../services/blogs'
import { useDispatch } from 'react-redux'
import { setUser } from '../reducers/currentUserReducer'
import { setError, setSuccess } from '../reducers/notificationReducer'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import Button from '../styles/Button'

const LoginButton = styled(Button)`
  border: 1px solid #ddd;
  color: #eee;
  background-color: #0a8a79;
  font-weight: bold;
  font-weight: normal;
  margin-top: 8px;
  padding: 4px 40px;
  margin-top: 15px;
  margin-bottom: 0;
`

const Form = styled.form`
  background-color: #eee;
  padding: 20px;
  border-radius: 6px;
  width: 60%;
  border-bottom: 4px solid #ddd;
`
const InputLine = styled.div``

const TextInput = styled.input`
  display: block;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 6px 8px;
  width: 60%;
  margin-bottom: 4px;
  font: inherit;
`

const Label = styled.label`
  font-weight: 500;
`

const LoginForm = () => {
  const username = useField('text')
  const password = useField('password')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  return (
    <>
      <h2>log in to application</h2>
      <Form onSubmit={loginHandler}>
        <InputLine>
          <Label>
            username
            <TextInput {...username.options} />
          </Label>
        </InputLine>
        <InputLine>
          <Label>
            password
            <TextInput {...password.options} />
          </Label>
        </InputLine>
        <LoginButton type="submit">Login</LoginButton>
      </Form>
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
      navigate('/')
    } catch (error) {
      dispatch(setError(error.response.data.error))
    }
  }
}

export default LoginForm

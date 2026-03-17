const LoginForm = ({ loginHandler, username, password }) => {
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
}

export default LoginForm

import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import blogService from './services/blogs'
import loginService from './services/login'
import Notification from './components/Notification'
import LoginForm from './components/LoginForm'
import CreateNewForm from './components/CreateNewForm'
import Toggleable from './components/Toggleable'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [currentUser, setCurrentUser] = useState(null)

  // Notification
  const [notification, setNotification] = useState(null)

  useEffect(loadBlogs, [])
  useEffect(() => loadUserFrom(window.localStorage), [])
  return (
    <>
      <Notification
        notification={notification}
        setNotification={setNotification}
      />
      {!currentUser ? (
        <LoginForm
          loginHandler={loginHandler}
          username={username}
          password={password}
          handleUsernameChange={createOnChangeHandlerTo(setUsername)}
          handlePasswordChange={createOnChangeHandlerTo(setPassword)}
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
            <CreateNewForm addBlog={addBlog} />
          </Toggleable>

          {blogs.map((blog) => (
            <Blog
              key={blog.id}
              blog={blog}
              displayRemoveButton={blog.user.username === currentUser.username}
              handleDeleteOf={handleDeleteOf}
              likeBlog={likeBlog}
              />
          ))}
        </div>
      )}
    </>
  )
  function createOnChangeHandlerTo(setState) {
    return ({ target }) => setState(target.value)
  }
  function loadBlogs() {
    blogService.getAll().then((blogs) => setBlogs(blogs.sort((a, b) => b.likes - a.likes)))
  }

  function loadUserFrom(source) {
    const userJSON = source.getItem('currentUser')
    if (userJSON) {
      const user = JSON.parse(userJSON)
      setCurrentUser(user)
      blogService.setToken(user.token)
    }
  }

  async function loginHandler(event) {
    event.preventDefault()
    try {
      const user = await loginService.login({ username, password })
      setCurrentUser(user)
      blogService.setToken(user.token)
      window.localStorage.setItem('currentUser', JSON.stringify(user))
      setUsername('')
      setPassword('')
      setNotification(['Logged in successfully', 'success'])
    } catch (error) {
      setNotification([error.response.data.error, 'error'])
    }
  }
  function logoutHandler(event) {
    window.localStorage.removeItem('currentUser')
    setCurrentUser(null)
  }
  async function addBlog(blogObject) {
    const createdBlog = await blogService.create(blogObject)
    try {
      setBlogs(blogs.concat(createdBlog).sort((a, b) => b.likes - a.likes))
      setNotification([
        `a new blog ${createdBlog.title} ${createdBlog.author} added`,
        'success',
      ])
    } catch (error) {
      setNotification([
        'there was an error while creating a new blog',
        'error',
      ])
    }
  }

  async function handleDeleteOf(blogToDelete) {
    let response = window.confirm(`Removing ${blogToDelete.title} by ${blogToDelete.author}`)
    if (!response) return
    await blogService.deleteById(blogToDelete.id)
    setBlogs(blogs.filter(blog => blog.id !== blogToDelete.id))
  }
  // there is a huge concurrency issue here...
  async function likeBlog(likedBlog) {
    const newBlog = incrementedLike(likedBlog)
    let updatedBlog = await blogService.update(likedBlog.id, newBlog)
    setBlogs(
      blogs
        .map(replace(likedBlog).by(updatedBlog))
        .sort((a, b) => b.likes - a.likes)
    )
  }
  // probably overengineered, it's not a good abstraction
  // but it's cool :D
  function replace(blogToReplace) {
    return {
      by: function(updatedBlog) {
        return (blog) =>
          blog.id === blogToReplace.id ? updatedBlog : blog
      }
    }
  }

  function incrementedLike(blog) {
    return {
      ...blog,
      likes: (blog.likes || 0) + 1,
      user: blog.user.id
    }
  }
}

export default App

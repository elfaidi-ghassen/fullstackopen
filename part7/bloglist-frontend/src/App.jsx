import { useEffect } from 'react'
import blogService from './services/blogs'
import Notification from './components/Notification'
import LoginForm from './components/LoginForm'
import { useDispatch, useSelector } from 'react-redux'
import { loadBlogs } from './reducers/blogsReducer'
import { setUser } from './reducers/currentUserReducer'
import {
  Navigate,
  NavLink,
  Route,
  BrowserRouter as Router,
  Routes,
} from 'react-router-dom'
import BlogsView from './components/BlogsView'
import UsersView from './components/UsersView'
import UserView from './components/UserView'
import BlogView from './components/BlogView'

import styled from 'styled-components'
import Navigation from './components/Navigation'
import Header from './components/Header'

const Page = styled.div`
  font-family: 'Open Sans', sans-serif;
  font-size: 16px;
  position: relative;
`

const Container = styled.div`
  width: 80%;
  margin: auto;
`

const App = () => {
  const dispatch = useDispatch()
  const currentUser = useSelector((state) => state.currentUser)

  useEffect(() => {
    dispatch(loadBlogs())
  }, [])
  useEffect(() => loadUserFrom(window.localStorage), [])
  return (
    <Page>
      <Router>
        <Notification />
        <Header />
        <Navigation />
        <Container>
          <Routes>
            <Route path="/" element={null} />
            <Route path="/blogs" element={<BlogsView />} />

            <Route
              path="/login"
              element={
                currentUser ? <Navigate replace to="/login" /> : <LoginForm />
              }
            />
            <Route path="/users" element={<UsersView />} />
            <Route path="/users/:id" element={<UserView />} />
            <Route path="/blogs/:id" element={<BlogView />} />
          </Routes>
        </Container>
      </Router>
    </Page>
  )

  function loadUserFrom(source) {
    const userJSON = source.getItem('currentUser')
    if (userJSON) {
      const user = JSON.parse(userJSON)
      dispatch(setUser(user))
      blogService.setToken(user.token)
    }
  }
}

export default App

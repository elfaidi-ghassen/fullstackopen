import { useContext, useEffect } from 'react'
import UserContext, { clearUser, setUser } from '../contexts/userContext'
import blogService from '../services/blogs'

const useCurrentUser = () => {
  const { currentUser, dispatchCurrentUser } = useContext(UserContext)
  useEffect(() => loadUserFrom(window.localStorage), [])

  function loadUserFrom(source) {
    const userJSON = source.getItem('currentUser')
    if (userJSON) {
      const user = JSON.parse(userJSON)
      dispatchCurrentUser(setUser(user))
      blogService.setToken(user.token)
    }
  }

  function logoutHandler(event) {
    window.localStorage.removeItem('currentUser')
    dispatchCurrentUser(clearUser())
  }

  return {
    value: currentUser,
    logoutHandler,
  }
}

export default useCurrentUser

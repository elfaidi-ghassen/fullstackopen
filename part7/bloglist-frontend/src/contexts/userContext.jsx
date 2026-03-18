import { createContext, useReducer } from 'react'

const UserContext = createContext()

// state: {user object} | null
const userReducer = (state, { type, payload }) => {
  switch (type) {
    case 'setUser':
      return payload
    case 'clearUser':
      return null
    default:
      return state
  }
}
export const UserContextProvider = (props) => {
  const [currentUser, dispatchCurrentUser] = useReducer(userReducer, null)
  return (
    <UserContext.Provider value={{ currentUser, dispatchCurrentUser }}>
      {props.children}
    </UserContext.Provider>
  )
}
export const setUser = (user) => {
  return {
    type: 'setUser',
    payload: user,
  }
}
export const clearUser = () => {
  return {
    type: 'clearUser',
  }
}
export default UserContext

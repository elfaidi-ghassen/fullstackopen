import { createContext, useReducer } from "react"


const NotificationContext = createContext()

const notificationReducer = (state, action) => {
  switch (action.type) {
    case 'DISPLAY':
      return {visible: true, message: action.payload.message}
      // action.payload.duration
    case 'CLEAR':
      return {visible: false, message: null}
    default:
      return state
  }
}

export const NotificationContextProvider = (props) => {
  const [notification, dispatchNotification] = useReducer(
    notificationReducer,
    {visible: false, message: null}
  )
  return (
    <NotificationContext.Provider value={{notification, dispatchNotification}}>
      {props.children}
    </NotificationContext.Provider>
  )
}

export const setNotification = (message) => {
  return {
    type: 'DISPLAY', 
    payload: { message}
  }
}
export const clearNotification = () => {
  return { type: 'CLEAR' }
}

export default NotificationContext
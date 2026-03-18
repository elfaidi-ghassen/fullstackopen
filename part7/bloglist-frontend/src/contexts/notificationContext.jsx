import { createContext, useReducer } from 'react'

const NotificationContext = createContext()

const notificationReducer = (state, { type, payload }) => {
  switch (type) {
    case 'setNotification':
      if (payload === null) return null
      return {
        message: payload.message,
        notificationType: payload.notificationType,
      }
    case 'clearNotification':
      return null
    default:
      return state
  }
}
export const NotificationContextProvider = (props) => {
  const [notification, dispatchNotification] = useReducer(
    notificationReducer,
    null,
  )
  return (
    <NotificationContext.Provider
      value={{ notification, dispatchNotification }}
    >
      {props.children}
    </NotificationContext.Provider>
  )
}

const setSuccess = (message) => {
  return {
    type: 'setNotification',
    payload: {
      message: message,
      notificationType: 'success',
    },
  }
}

const setError = (message) => {
  return {
    type: 'setNotification',
    payload: {
      message: message,
      notificationType: 'error',
    },
  }
}

const clearNotification = () => {
  return {
    type: 'clearNotification',
  }
}

export { setSuccess, setError, clearNotification }
export default NotificationContext

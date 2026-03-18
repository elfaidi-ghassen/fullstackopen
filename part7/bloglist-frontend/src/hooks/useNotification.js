import { useContext } from 'react'
import NotificationContext, {
  clearNotification,
  setError,
  setSuccess,
} from '../contexts/notificationContext'

let timeoutId = null
export const useNotification = () => {
  const { notification, dispatchNotification } = useContext(NotificationContext)
  const success = (message, duration = 5000) => {
    if (timeoutId !== null) clearTimeout(timeoutId)
    dispatchNotification(setSuccess(message))
    timeoutId = setTimeout(
      () => dispatchNotification(clearNotification()),
      duration,
    )
  }
  const error = (message, duration = 5000) => {
    if (timeoutId !== null) clearTimeout(timeoutId)
    dispatchNotification(setError(message))
    timeoutId = setTimeout(
      () => dispatchNotification(clearNotification()),
      duration,
    )
  }
  return {
    value: notification,
    success,
    error,
  }
}

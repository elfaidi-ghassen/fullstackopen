import { useContext } from 'react'
import './popUp.css'
import NotificationContext from '../contexts/notificationContext'
import { useNotification } from '../hooks/useNotification'

const Notification = () => {
  const notification = useNotification()
  if (notification.value === null) return
  let { message, notificationType } = notification.value
  let notificationStyle = {
    width: 'fit-content',
    padding: '10px 15px',
    borderRadius: '6px',
  }

  let errorStyle = {
    ...notificationStyle,
    color: '#6e0000ff',
    backgroundColor: '#ffa5a5ff',
  }
  let successStyle = {
    ...notificationStyle,
    color: '#186e00ff',
    backgroundColor: '#b7ffa5ff',
  }
  return (
    <div
      className="animate-pop-up"
      style={notificationType === 'success' ? successStyle : errorStyle}
    >
      {message}
    </div>
  )
}
export default Notification

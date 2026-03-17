import { useSelector } from 'react-redux'
import './popUp.css'

const Notification = () => {
  const notification = useSelector((state) => state.notification)
  if (notification.message === null) return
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
      style={
        notification.notificationType === 'success' ? successStyle : errorStyle
      }
    >
      {notification.message}
    </div>
  )
}
export default Notification

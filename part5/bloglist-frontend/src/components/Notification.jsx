import './popUp.css'

const Notification = ({ notification, setNotification }) => {
  if (notification === null) return
  let [message, type, duration] = notification
  clearNotificationAfter(duration)
  let notificationStyle = {
    width: 'fit-content',
    padding: '10px 15px',
    borderRadius: '6px'
  }

  let errorStyle = {
    ...notificationStyle,
    color: '#6e0000ff',
    backgroundColor: '#ffa5a5ff'
  }
  let successStyle = {
    ...notificationStyle,
    color: '#186e00ff',
    backgroundColor: '#b7ffa5ff'
  }
  return (
    <div className='animate-pop-up' style={type === 'success' ? successStyle : errorStyle}>{message}</div>
  )
  function clearNotificationAfter(ms=5000) {
    setTimeout(() => setNotification(null), ms)
  }
}
export default Notification
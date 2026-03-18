import { useSelector } from 'react-redux'
import './popUp.css'
import styled from 'styled-components'

const StyledNotification = styled.div`
  position: fixed;
  left: 50%;
  top: 10px;
  transform: translate(-50%);

  width: fit-content;
  padding: 10px 15px;
  border-radius: 6px;
  box-shadow: 0 0 10px 10px #00000079;

  color: ${(props) => (props.$type === 'success' ? '#186e00ff' : '#6e0000ff')};
  background-color: ${(props) =>
    props.$type === 'success' ? '#b7ffa5ff' : '#ffa5a5ff'};
`

const Notification = () => {
  const notification = useSelector((state) => state.notification)
  if (notification.message === null) return

  return (
    <StyledNotification
      className="animate-pop-up"
      $type={notification.notificationType}
    >
      {notification.message}
    </StyledNotification>
  )
}
export default Notification

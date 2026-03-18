import ReactDOM from 'react-dom/client'
import App from './App'
import { NotificationContextProvider } from './contexts/notificationContext'
import { BlogsContextProvider } from './contexts/blogsContext'
import { UserContextProvider } from './contexts/userContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <UserContextProvider>
    <BlogsContextProvider>
      <NotificationContextProvider>
        <App />
      </NotificationContextProvider>
    </BlogsContextProvider>
  </UserContextProvider>,
)

import ReactDOM from 'react-dom/client'
import App from './App'
import { configureStore } from '@reduxjs/toolkit'
import notificationReducer from './reducers/notificationReducer'
import blogsReducer from './reducers/blogsReducer'
import usersReducer from './reducers/usersReducer'
import currentUserReducer from './reducers/currentUserReducer'
import viewedBlogReducer from './reducers/viewedBlogReducer'
import userReducer from './reducers/userReducer'
import { Provider } from 'react-redux'
import './main.css'
const store = configureStore({
  reducer: {
    notification: notificationReducer,
    blogs: blogsReducer,
    currentUser: currentUserReducer,
    users: usersReducer,
    viewedUser: userReducer,
    viewedBlog: viewedBlogReducer,
  },
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>,
)

import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  message: null,
  notificationType: null,
}
const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    setMessage(state, { payload }) {
      state.message = payload.message
      state.notificationType = payload.notificationType
    },
  },
})
const { setMessage } = notificationSlice.actions
const setSuccess = (message) => {
  return (dispatch) => {
    dispatch(setMessage({ message, notificationType: 'success' }))
    setTimeout(() => {
      dispatch(setMessage({ message: null, notificationType: null }))
    }, 5000)
  }
}

const setError = (message) => {
  return (dispatch) => {
    dispatch(setMessage({ message, notificationType: 'error' }))
    setTimeout(() => {
      dispatch(setMessage({ message: null, notificationType: null }))
    }, 5000)
  }
}

export { setSuccess, setError }
export default notificationSlice.reducer

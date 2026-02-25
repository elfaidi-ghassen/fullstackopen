import { createSlice } from "@reduxjs/toolkit";



const notificationSlice = createSlice({
  name: 'notification',
  initialState: {visible: false, message: ''},
  reducers: {
    display(state, action) {
      state.visible = true
      state.message = action.payload
    },
    clear() {
      return {visible: false, message: ''}
    },
  }
})
const { display } = notificationSlice.actions
const { clear } = notificationSlice.actions


let timeoutId = null
export const setNotification = (message, duration) => {
  return (dispatch) => {
    dispatch(display(message))
    // if there is another timer running
    if (timeoutId != null) clearTimeout(timeoutId)
    timeoutId = setTimeout(() => {
      dispatch(clear())
      timeoutId = null
    }, duration * 1000)
  }
}

export default notificationSlice.reducer
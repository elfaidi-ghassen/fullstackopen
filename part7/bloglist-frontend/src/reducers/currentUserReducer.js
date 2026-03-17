import { createSlice } from '@reduxjs/toolkit'

const initialState = null
const currentUserReducer = createSlice({
  name: 'currentUser',
  initialState,
  reducers: {
    setUser(state, action) {
      return action.payload
    },
  },
})

export const { setUser } = currentUserReducer.actions
export default currentUserReducer.reducer

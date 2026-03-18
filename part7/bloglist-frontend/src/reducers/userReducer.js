import { createSlice } from '@reduxjs/toolkit'
import userService from '../services/users'

const initialState = null
const userSlice = createSlice({
  name: 'viewdUser',
  initialState,
  reducers: {
    setUser(state, { payload }) {
      return payload
    },
  },
})
const { setUser } = userSlice.actions
const loadUserById = (id) => {
  return async (dispatch) => {
    const user = await userService.getById(id)
    dispatch(setUser(user))
  }
}

// Exports
export { loadUserById }
export default userSlice.reducer

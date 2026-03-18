import { createSlice } from '@reduxjs/toolkit'
import userService from '../services/users'

const initialState = []
const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers(state, { payload }) {
      return payload
    },
  },
})
const { setUsers } = usersSlice.actions
const loadUsers = () => {
  return async (dispatch) => {
    const users = await userService.getAll()
    dispatch(setUsers(users))
  }
}

// Exports
export { loadUsers }
export default usersSlice.reducer

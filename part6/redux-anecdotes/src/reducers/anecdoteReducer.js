import { createSlice } from "@reduxjs/toolkit"
import anecdotesService from "../services/anecdotesService"
const initialState = [

]

// helper function
function incrementerFor(id) {
  return anecdote =>
    anecdote.id != id 
    ? anecdote 
    : {...anecdote, votes: anecdote.votes + 1}
}


const anecdoteSlice = createSlice({
  name: 'anecdotes',
  initialState,
  reducers: {
    voteFor(state, { payload: id }) {
      return state.map(incrementerFor(id))
    },
    appendAnecdote(state, action) {
      state.push(action.payload)
    },
    setAnecdotes(state, action) {
      return action.payload
    }
  }
})

const { setAnecdotes, appendAnecdote } = anecdoteSlice.actions
export const initializeAnecdotes = () => {
  return async (dispatch) => {
    const anecdotes = await anecdotesService.getAll()
    await dispatch(setAnecdotes(anecdotes))
  }
}

export const createAnecdote = (newAnecdote) => {
  return async (dispatch) => {
    const anecdote = 
      await anecdotesService.create({...newAnecdote, votes: 0})
    dispatch(appendAnecdote(anecdote))
  }
}

const { voteFor } = anecdoteSlice.actions
export const incrementVoteFor = (anecdote) => {
  return async (dispatch) => {
    const updated = {...anecdote, votes: anecdote.votes + 1}
    await anecdotesService.update(anecdote.id, updated)
    dispatch(voteFor(anecdote.id))
  }
}

export default anecdoteSlice.reducer
import { useSelector, useDispatch } from 'react-redux'
import { incrementVoteFor } from '../reducers/anecdoteReducer'
import { setNotification } from '../reducers/NotificationReducer'

const AnecdoteList = () => {
  const anecdotes = useSelector(({anecdotes, filter}) => {
    if (filter === '') return anecdotes
    return anecdotes.filter(anecdote => anecdote.content.includes(filter))
  })

  const dispatch = useDispatch()
  const vote = anecdote => {
    dispatch(incrementVoteFor(anecdote))
    dispatch(setNotification(`You voted ${anecdote.content}'`, 5))
  }
  
  return <>
    {anecdotes.length === 0 && 'no anecdotes found'}
    {anecdotes.toSorted(byVotes).map((anecdote) => (
      <div key={anecdote.id}>
        <div>{anecdote.content}</div>
        <div>
          has {anecdote.votes}
          <button onClick={() => vote(anecdote)}>vote</button>
        </div>
      </div>
    ))}
  </>

  function byVotes(a, b) {
    return b.votes - a.votes
  }
}

export default AnecdoteList
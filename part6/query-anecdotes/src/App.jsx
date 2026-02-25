import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import { fetchAnecdotes, updateAnecdote } from './requests/anecdotes'
import { useContext } from 'react'
import NotificationContext, { clearNotification, setNotification } from './contexts/NotificationContext'

const App = () => {
  const queryClient = useQueryClient()
  const { dispatchNotification } = useContext(NotificationContext)
  const upvoteAnecdoteMutation = useMutation({
    mutationFn: (args) => updateAnecdote(args.id, args.updatedAnecdote),
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ['anecdotes']})
    }
  })
  const handleVote = (anecdote) => {
    const id = anecdote.id
    const updatedAnecdote = {...anecdote, votes: anecdote.votes + 1}
    upvoteAnecdoteMutation.mutate({id, updatedAnecdote})
    dispatchNotification(setNotification(`Anecdote '${anecdote.content}' voted`))
    setTimeout(() => {
        dispatchNotification(clearNotification())
    }, 5000)
  }

  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: fetchAnecdotes,
    retry: false
  })

  if (result.isPending) {
    return (
      <div>loading...</div>
    )
  }

  if (result.isError) {
    return (
      <div>anecdote service not available due to problems in server</div>
    )
  }
  const anecdotes = result.data

  
  return (
      <div>
        <h3>Anecdote app</h3>
        <Notification />
        <AnecdoteForm />
        {anecdotes.map((anecdote) => (
          <div key={anecdote.id}>
            <div>{anecdote.content}</div>
            <div>
              has {anecdote.votes}
              <button onClick={() => handleVote(anecdote)}>vote</button>
            </div>
          </div>
        ))}
      </div>
  )
}

export default App

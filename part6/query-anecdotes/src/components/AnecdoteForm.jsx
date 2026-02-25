import { useQueryClient, useMutation } from "@tanstack/react-query"
import { createAnecdote } from "../requests/anecdotes"
import { useContext } from "react"
import NotificationContext, { clearNotification, setNotification } from "../contexts/NotificationContext"

const AnecdoteForm = () => {
  const { dispatchNotification } = useContext(NotificationContext)
  const quertClient = useQueryClient()
  const newAnecdoteMutation = useMutation({
    mutationFn: createAnecdote,
    onSuccess: () => {
      quertClient.invalidateQueries({queryKey: ['anecdotes']})
      dispatchNotification(setNotification('Anecdote created successfully'))
      setTimeout(() => {
          dispatchNotification(clearNotification())
      }, 5000)
    },
    onError: () => {
      dispatchNotification(setNotification('too short, must have length 5 or more'))
      setTimeout(() => {
          dispatchNotification(clearNotification())
      }, 5000)
    }
  })

  const onCreate = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    event.target.anecdote.value = ''
    newAnecdoteMutation.mutate({content, votes: 0})
  }

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name="anecdote" />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm

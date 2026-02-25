const baseURL = 'http://localhost:3001/anecdotes'

export const fetchAnecdotes = async() => {
  const result = await fetch(baseURL)
  if (!result.ok) {
    throw Error('failed to fetch anecdotes')
  }
  return await result.json()
}

export const createAnecdote = async (anecdote) => {
  const options = {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(anecdote)
  }
  const result = await fetch(baseURL, options)
  if (!result.ok) {
    throw Error('failed to create anecdote')
  }
  return await result.json()
}

export const updateAnecdote = async (id, anecode) => {
  const options = {
    method: 'PUT',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(anecode)
  }
  const result = await fetch(`${baseURL}/${id}`, options)
  if (!result.ok) {
    throw Error('failed to update note')
  }
  return await result.json()
}
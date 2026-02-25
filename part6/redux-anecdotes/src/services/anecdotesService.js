
const URL = 'http://localhost:3001/anecdotes'
const getAll = async () => {
  const response = await fetch(URL)
  if (!response.ok) {
    throw Error('Failed to fetch anecdotes')
  }
  return await response.json()
}
const create = async (anecdote) => {
  const options = {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(anecdote)
  }
  const response = await fetch(URL, options)
  if (!response.ok) {
    throw Error('Failed to create note')
  }
  return await response.json()
}

const update = async (id, anecdote) => {
  const options = {
    method: 'PUT',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(anecdote)
  }
  const response = await fetch(`${URL}/${id}`, options)
  if (!response.ok) {
    throw Error('Failed to create note')
  }
  return await response.json()
}

export default {
  getAll, create, update
}
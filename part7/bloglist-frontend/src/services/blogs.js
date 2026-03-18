import axios from 'axios'
const baseUrl = '/api/blogs'
let token = null
const getAll = () => {
  const request = axios.get(baseUrl)
  return request.then((response) => response.data)
}

const getById = (id) => {
  const request = axios.get(`${baseUrl}/${id}`)
  return request.then((response) => response.data)
}

const create = (blog) => {
  const config = {
    headers: { Authorization: token },
  }
  const request = axios.post(baseUrl, blog, config)
  return request.then((response) => response.data)
}
const update = (id, newBlog) => {
  const config = {
    headers: { Authorization: token },
  }
  const request = axios.put(`${baseUrl}/${id}`, newBlog, config)
  return request.then((response) => response.data)
}

const deleteById = (id) => {
  const config = {
    headers: { Authorization: token },
  }
  return axios.delete(`${baseUrl}/${id}`, config)
}

function setToken(newToken) {
  token = `Bearer ${newToken}`
}

export default { getAll, create, update, deleteById, setToken, getById }

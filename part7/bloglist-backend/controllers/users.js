const userRouter = require('express').Router()
const User = require('../models/user')
const bcrypt = require('bcrypt')

userRouter.get('/', async (request, response) => {
  const users = await User.find({}).populate('blogs', {
    title: 1,
    url: 1,
    author: 1,
  })
  response.json(users)
})
userRouter.get('/:id', async (request, response) => {
  const id = request.params.id
  const user = await User.findById(id).populate('blogs', {
    title: 1,
    url: 1,
    author: 1,
  })
  response.json(user)
})

userRouter.post('/', async (request, response) => {
  let { username, name, password } = request.body
  if (!password || password.length < 3) {
    const error = new Error('Invalide password')
    error.name = 'ValidationError'
    throw error
  }
  const saltRounds = 10
  const passwordHash = await bcrypt.hash(password, saltRounds)
  const user = new User({
    username,
    name,
    passwordHash,
  })
  const savedUser = await user.save()
  response.status(201).json(savedUser)
})

module.exports = userRouter

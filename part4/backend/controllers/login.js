const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const loginRouter = require('express').Router()
const User = require('../models/user')
const customError = require('../utils/custom_error')

loginRouter.post('/', async (request, response) => {
  const { username, password } = request.body
  let user = await User.findOne({ username })
  // NOTE: bcrypt throws an error if one of the arguments isn't a string
  if (!user) {
    throw customError.Authentication('invalid username or password')
  }

  let isValid = await comparePasswordWithHash(password, user.passwordHash)
  if (!isValid) {
    throw customError.Authentication('invalid username or password')
  }

  let tokenForUser =  {
    username: user.username,
    id: user._id
  }
  const token = jwt.sign(tokenForUser, process.env.SECRET)

  response
    .status(200)
    .send({token, username: user.username, name: user.name})

})


async function comparePasswordWithHash(password, hash) {
  return password !== null &&
          hash !== null &&
          await bcrypt.compare(password, hash)
}

module.exports = loginRouter
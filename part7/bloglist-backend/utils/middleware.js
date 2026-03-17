const logger = require('./logger')
const User = require('../models/user')
const jwt = require('jsonwebtoken')
const CustomError = require('./custom_error')
function requestLogger(request, response, next) {
  logger.info('Method:', request.method)
  logger.info('Path:', request.path)
  logger.info('Body:', request.body)
  logger.info('---')
  next()
}

function unknownEndpoint(request, response, next) {
  response.status(404).send({error: 'unkown end point'})
  next()
}


function errorHandler(error, request, response, next) {
  logger.error(error.message)
  if (error.name == 'CastError') {
    return response.status(400).send({ error: 'malformatted id' })
  } else if (error.name === 'ValidationError') {
    return response.status(400).json({ error: error.message })
  } else if (error.name === 'MongoServerError') {
    return response.status(400).json({ error: error.message })
  } else if (error.name === 'AuthenticationError') {
    return response.status(401).json({ error: error.message })
  } else if (error.name === 'JsonWebTokenError') {
    return response.status(401).json({ error: error.message })
  }
  next(error)
}


function tokenExtractor(request, response, next) {
  request.token = getTokenFrom(request) || ''
  next()
}
async function userExtractor(request, response, next) {
  // jwt.verify will throw an error if the token is invalid
  let decodedPayload = jwt.verify(request.token || '', process.env.SECRET)

  // Defensive check: ensure token contains the 'id' field.
  // the website might need to creates different kinds of tokens at some point
  // someone malicious who wants to crash the server,
  // could crafts a POST request but includes a misplaced valid token
  // I think letting it crash seems like a better idea...
  // because if we can create different kinds of tokens, we probably should add something like a 'type' field
  if (!decodedPayload.id) {
    throw CustomError.Authentication('invalid token')
  }
  let user = await User.findById(decodedPayload.id)
  request.user = user
  next()
}


function requestLogger(request, response, next) {
  logger.info('Method:', request.method)
  logger.info('Path:', request.path)
  logger.info('Body:', request.body)
  logger.info('---')
  next()
}


// Helpers
// getTokenFrom(request): String | null
function getTokenFrom(request) {
  // Extract the JWT from Authorization header (format: "Bearer <token>")
  let authorizationHeader = request.get('authorization') // string | undefined
  if (authorizationHeader && authorizationHeader.startsWith('Bearer ')) {
    return authorizationHeader.replace('Bearer ', '')
  }
  return null
}

module.exports = {
  requestLogger,
  unknownEndpoint,
  errorHandler,
  tokenExtractor,
  userExtractor
}
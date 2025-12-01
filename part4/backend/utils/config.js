require('dotenv').config()
const Error = require('./custom_error')
function getMongoURI() {
  if (process.env.NODE_ENV === undefined) {
    throw Error.Config('NODE_ENV must be set')
  }
  return process.env.NODE_ENV === 'test'
    ? process.env.TEST_MONGODB_URI
    : process.env.MONGO_URI
}



function getPort() {
  return process.env.PORT || 3003
}

module.exports = { getMongoURI, getPort }
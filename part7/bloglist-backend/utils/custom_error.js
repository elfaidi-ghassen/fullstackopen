

function Authentication(message) {
  let error = new Error(message)
  error.name = 'AuthenticationError'
  return error
}
function Config(message) {
  let error = new Error(message)
  error.name = 'ConfigError'
  return error
}

module.exports = {
  Authentication, Config
}
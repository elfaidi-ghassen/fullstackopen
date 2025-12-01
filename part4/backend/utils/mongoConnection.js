const mongoose = require('mongoose')
const logger = require('../utils/logger')
const config = require('../utils/config')

function start() {
  logger.info(`connecting to ${config.getMongoURI()}`)
  mongoose
    .connect(config.getMongoURI())
    .then(() => {
      logger.info('connected to MongoDB')
    })
    .catch((error) => {
      logger.error('error connecting to MongoDB:', error.message)
    })
}

module.exports = {start}
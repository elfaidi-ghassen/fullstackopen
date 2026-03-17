const app = require('./app.js')
const logger = require('./utils/logger')
const config = require('./utils/config')

app.listen(config.getPort(), () => {
  logger.info(`Server running on port ${config.getPort()}`)
})

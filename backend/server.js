const path = require('path')
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
require('dotenv').config()
const { errorHandler } = require('./src/middlewares/errorHandler')
const { logMiddleware } = require('./src/middlewares/logMiddleware')
const { runMigrations, runSeeds } = require('./src/utils/seedRunner')

const app = express()
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net"],
      imgSrc: ["'self'", "data:", "https://img.youtube.com", "https://i.ytimg.com"],
      connectSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      frameSrc: ["'self'", "https://www.youtube.com"]
    }
  }
}))
app.use(cors({ origin: '*' }))
app.use(morgan('dev'))
app.use(express.json())

app.use(express.static(path.join(__dirname, '..', 'frontend')))

app.use('/api', logMiddleware)

app.use('/api/auth', require('./src/routes/auth'))
app.use('/api/exercises', require('./src/routes/exercises'))
app.use('/api/programs', require('./src/routes/programs'))
app.use('/api/muscles', require('./src/routes/muscles'))
app.use('/api/favorites', require('./src/routes/favorites'))
app.use('/api/users', require('./src/routes/users'))
app.use('/api/nutrition', require('./src/routes/nutrition'))
app.use('/api/progress', require('./src/routes/progress'))
app.use('/api/logs', require('./src/routes/logs'))

app.use(errorHandler)

const start = async () => {
  try { 
    console.log('Running migrations...')
    await runMigrations() 
    console.log('Migrations done.')
  } catch (e) { console.error('Migration error:', e) }
  
  try { 
    console.log('Running seeds...')
    await runSeeds() 
    console.log('Seeds done.')
  } catch (e) { console.error('Seed error:', e) }
  
  const port = process.env.PORT || 3000
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`)
  })
}

start()

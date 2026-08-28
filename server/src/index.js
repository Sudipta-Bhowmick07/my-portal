import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import dotenv from 'dotenv'

import { connectDB } from './config/db.js'
import authRoutes from './routes/auth.js'
import userRoutes from './routes/users.js'
import projectRoutes from './routes/projects.js'
import fileRoutes from './routes/files.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'

dotenv.config()
await connectDB()

const app = express()

app.use(helmet()) // 1. security headers
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
) // 2. CORS
app.use(express.json({ limit: '1mb' })) // 3. parse JSON bodies
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 })) // 4. throttle

app.use('/uploads', express.static('uploads')) // dev-only local file serving

app.get('/api/health', (req, res) => res.json({ ok: true }))

app.use('/api/auth', authRoutes) // 5. feature routes
app.use('/api/users', userRoutes)
app.use('/api/projects', projectRoutes)
app.use('/api/files', fileRoutes)

app.use(notFound)
app.use(errorHandler) // 6. error handler LAST

const port = process.env.PORT || 5000
app.listen(port, () => console.log(`Server running on port ${port}`))

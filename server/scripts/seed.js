import mongoose from 'mongoose'
import dotenv from 'dotenv'
import User from '../src/models/User.js'
import Project from '../src/models/Project.js'

dotenv.config()

const SEED_PASSWORD = 'Password123!'

async function seed() {
  await mongoose.connect(process.env.MONGO_URI)
  console.log('MongoDB connected — seeding...')

  await User.deleteMany({ email: { $in: ['admin@example.com', 'user@example.com'] } })
  await Project.deleteMany({})

  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@example.com',
    password: SEED_PASSWORD,
    role: 'admin',
  })

  const user = await User.create({
    name: 'Example User',
    email: 'user@example.com',
    password: SEED_PASSWORD,
    role: 'user',
  })

  await Project.create([
    { name: 'Website Redesign', description: 'Refresh the marketing site', owner: user._id },
    { name: 'Internal Tools', description: 'Ops dashboards', owner: user._id, status: 'archived' },
    { name: 'Q3 Reporting', description: 'Automate quarterly reports', owner: admin._id },
  ])

  console.log('Seeded:')
  console.log(`  admin@example.com / ${SEED_PASSWORD}  (admin)`)
  console.log(`  user@example.com  / ${SEED_PASSWORD}  (user)`)

  await mongoose.disconnect()
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})

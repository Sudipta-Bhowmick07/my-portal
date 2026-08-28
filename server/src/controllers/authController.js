import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  })

const toSafeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
})

export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body

    const existing = await User.findOne({ email })
    if (existing) {
      return res.status(409).json({ message: 'email already exists' })
    }

    // role is never accepted from the client — always defaults to 'user'
    const user = new User({ name, email, password })
    await user.save()

    const token = signToken(user)
    res.status(201).json({ token, user: toSafeUser(user) })
  } catch (err) {
    next(err)
  }
}

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email }).select('+password')
    // Same generic message whether the email doesn't exist or the password
    // is wrong — avoids leaking which emails have accounts.
    if (!user || !user.isActive || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    user.lastLoginAt = new Date()
    await user.save()

    const token = signToken(user)
    res.json({ token, user: toSafeUser(user) })
  } catch (err) {
    next(err)
  }
}

export const me = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password')
    if (!user) return res.status(404).json({ message: 'User not found' })
    res.json(toSafeUser(user))
  } catch (err) {
    next(err)
  }
}

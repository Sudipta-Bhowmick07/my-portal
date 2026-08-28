import User from '../models/User.js'

export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password')
    if (!user) return res.status(404).json({ message: 'User not found' })
    res.json(user)
  } catch (err) {
    next(err)
  }
}

export const updateProfile = async (req, res, next) => {
  try {
    // req.body has already been stripped down to allowed fields by
    // updateProfileSchema — role/email/isActive/_id can never arrive here.
    const user = await User.findByIdAndUpdate(req.user.id, req.body, {
      new: true,
      runValidators: true,
    }).select('-password')
    if (!user) return res.status(404).json({ message: 'User not found' })
    res.json(user)
  } catch (err) {
    next(err)
  }
}

export const listUsers = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1)
    const limit = Math.min(100, parseInt(req.query.limit) || 20)
    const search = req.query.search?.trim()
    const role = req.query.role

    const filter = {}
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ]
    }
    if (role) filter.role = role

    const [items, total] = await Promise.all([
      User.find(filter)
        .select('-password')
        .skip((page - 1) * limit)
        .limit(limit)
        .sort({ createdAt: -1 }),
      User.countDocuments(filter),
    ])

    res.json({ items, total, page, pages: Math.ceil(total / limit) || 1 })
  } catch (err) {
    next(err)
  }
}

export const changeUserRole = async (req, res, next) => {
  try {
    const { id } = req.params
    const { role } = req.body

    if (id === req.user.id) {
      return res.status(400).json({ message: "You cannot change your own role" })
    }

    const user = await User.findByIdAndUpdate(id, { role }, { new: true }).select(
      '-password'
    )
    if (!user) return res.status(404).json({ message: 'User not found' })
    res.json(user)
  } catch (err) {
    next(err)
  }
}

export const setUserActive = async (req, res, next) => {
  try {
    const { id } = req.params
    const { isActive } = req.body // boolean, validated by setActiveSchema

    if (id === req.user.id && isActive === false) {
      return res.status(400).json({ message: 'You cannot deactivate your own account' })
    }

    // Soft delete/restore — toggles isActive, always retains data. See doc 06.
    const user = await User.findByIdAndUpdate(id, { isActive }, { new: true }).select(
      '-password'
    )
    if (!user) return res.status(404).json({ message: 'User not found' })
    res.json(user)
  } catch (err) {
    next(err)
  }
}

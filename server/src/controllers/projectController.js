import Project from '../models/Project.js'

// Every query below is scoped to req.user.id unless the user is an admin.
// Forgetting the owner filter is the most common security bug in this
// codebase pattern — it lets any logged-in user read every other user's data.

export const list = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1)
    const limit = Math.min(100, parseInt(req.query.limit) || 20)
    const search = req.query.search?.trim()

    const filter = { owner: req.user.id }
    if (search) filter.name = { $regex: search, $options: 'i' }

    const [items, total] = await Promise.all([
      Project.find(filter)
        .populate('owner', 'name email')
        .skip((page - 1) * limit)
        .limit(limit)
        .sort({ createdAt: -1 })
        .lean(),
      Project.countDocuments(filter),
    ])

    res.json({ items, total, page, pages: Math.ceil(total / limit) || 1 })
  } catch (err) {
    next(err)
  }
}

export const getOne = async (req, res, next) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      owner: req.user.id,
    }).populate('owner', 'name email')
    if (!project) return res.status(404).json({ message: 'Project not found' })
    res.json(project)
  } catch (err) {
    next(err)
  }
}

export const create = async (req, res, next) => {
  try {
    const project = await Project.create({ ...req.body, owner: req.user.id })
    res.status(201).json(project)
  } catch (err) {
    next(err)
  }
}

export const update = async (req, res, next) => {
  try {
    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      req.body,
      { new: true, runValidators: true }
    )
    if (!project) return res.status(404).json({ message: 'Project not found' })
    res.json(project)
  } catch (err) {
    next(err)
  }
}

export const remove = async (req, res, next) => {
  try {
    const project = await Project.findOneAndDelete({
      _id: req.params.id,
      owner: req.user.id,
    })
    if (!project) return res.status(404).json({ message: 'Project not found' })
    res.json({ message: 'Project deleted' })
  } catch (err) {
    next(err)
  }
}

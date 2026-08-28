import fs from 'fs/promises'
import path from 'path'
import File from '../models/File.js'

export const upload = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file provided' })

    const file = await File.create({
      filename: req.file.originalname,
      storageKey: req.file.filename, // local dev storage — see doc 08 for S3 in prod
      mimeType: req.file.mimetype,
      size: req.file.size,
      uploadedBy: req.user.id,
    })

    res.status(201).json({
      id: file._id,
      filename: file.filename,
      size: file.size,
      url: `/uploads/${file.storageKey}`,
      uploadedAt: file.createdAt,
    })
  } catch (err) {
    next(err)
  }
}

export const list = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1)
    const limit = Math.min(100, parseInt(req.query.limit) || 20)

    const filter = { uploadedBy: req.user.id }

    const [items, total] = await Promise.all([
      File.find(filter).skip((page - 1) * limit).limit(limit).sort({ createdAt: -1 }),
      File.countDocuments(filter),
    ])

    res.json({ items, total, page, pages: Math.ceil(total / limit) || 1 })
  } catch (err) {
    next(err)
  }
}

export const remove = async (req, res, next) => {
  try {
    const file = await File.findById(req.params.id)
    if (!file) return res.status(404).json({ message: 'File not found' })

    const isOwner = String(file.uploadedBy) === req.user.id
    const isAdmin = req.user.role === 'admin'
    if (!isOwner && !isAdmin) return res.status(403).json({ message: 'Forbidden' })

    // Remove the object first, then the DB record — if disk/S3 delete fails
    // we still have a record of what needs cleaning up. See doc 06.
    await fs.unlink(path.join('uploads', file.storageKey)).catch(() => {})
    await file.deleteOne()

    res.json({ message: 'File deleted' })
  } catch (err) {
    next(err)
  }
}

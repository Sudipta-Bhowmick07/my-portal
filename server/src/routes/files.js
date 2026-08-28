import express from 'express'
import multer from 'multer'
import path from 'path'
import { protect } from '../middleware/auth.js'
import * as fileController from '../controllers/fileController.js'

const router = express.Router()

const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    const allowed = ['.jpg', '.jpeg', '.png', '.pdf']
    cb(null, allowed.includes(path.extname(file.originalname).toLowerCase()))
  },
})

router.post('/upload', protect, upload.single('file'), fileController.upload)
router.get('/', protect, fileController.list)
router.delete('/:id', protect, fileController.remove)

export default router

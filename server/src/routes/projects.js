import express from 'express'
import { protect } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import { createProjectSchema, updateProjectSchema } from '../utils/validators.js'
import * as projectController from '../controllers/projectController.js'

const router = express.Router()

router.get('/', protect, projectController.list)
router.post('/', protect, validate(createProjectSchema), projectController.create)
router.get('/:id', protect, projectController.getOne)
router.put('/:id', protect, validate(updateProjectSchema), projectController.update)
router.delete('/:id', protect, projectController.remove)

export default router

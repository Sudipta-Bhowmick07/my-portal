import express from 'express'
import { protect, requireRole } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import { updateProfileSchema, changeRoleSchema, setActiveSchema } from '../utils/validators.js'
import * as userController from '../controllers/userController.js'

const router = express.Router()

router.get('/profile', protect, userController.getProfile)
router.put('/profile', protect, validate(updateProfileSchema), userController.updateProfile)

router.get('/', protect, requireRole('admin'), userController.listUsers)
router.patch(
  '/:id/role',
  protect,
  requireRole('admin'),
  validate(changeRoleSchema),
  userController.changeUserRole
)
router.patch(
  '/:id/status',
  protect,
  requireRole('admin'),
  validate(setActiveSchema),
  userController.setUserActive
)

export default router

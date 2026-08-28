import { z } from 'zod'

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(8),
})

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1),
})

// Only fields a user may change on their own profile. role/email/isActive/_id
// are deliberately excluded to prevent privilege escalation.
export const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
})

export const changeRoleSchema = z.object({
  role: z.enum(['user', 'admin']),
})

export const setActiveSchema = z.object({
  isActive: z.boolean(),
})

export const createProjectSchema = z.object({
  name: z.string().trim().min(2).max(120),
  description: z.string().max(2000).optional(),
})

export const updateProjectSchema = z.object({
  name: z.string().trim().min(2).max(120).optional(),
  description: z.string().max(2000).optional(),
  status: z.enum(['active', 'archived']).optional(),
})

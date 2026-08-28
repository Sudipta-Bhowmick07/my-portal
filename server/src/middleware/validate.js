export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body)
  if (!result.success) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`),
    })
  }
  req.body = result.data // stripped of unknown keys — prevents mass assignment
  next()
}

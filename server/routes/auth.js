import { Router } from 'express'
import jwt from 'jsonwebtoken'

const router = Router()
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me'

router.post('/login', (req, res) => {
  const { email, password, role } = req.body || {}
  if (!email || !password || !role) {
    return res.status(400).json({ message: 'email, password, role required' })
  }
  const allowed = ['admin', 'receptionist', 'client']
  if (!allowed.includes(role)) {
    return res.status(400).json({ message: 'invalid role' })
  }
  const token = jwt.sign({ sub: email, role }, JWT_SECRET, { expiresIn: '8h' })
  res.json({
    token,
    user: {
      email,
      role,
      name:
        role === 'admin'
          ? 'Dr. Admin'
          : role === 'receptionist'
            ? 'Priya Sharma'
            : 'Client User',
    },
  })
})

export default router

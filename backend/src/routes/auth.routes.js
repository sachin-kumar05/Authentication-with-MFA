import {Router} from 'express'
import { signup, login, enableMFA, verifyAndEnableMFA, verifyLoginMFA } from '../controllers/auth.controller.js'
import { protect } from '../middlewares/auth.middleware.js'

const authRoutes = Router()

authRoutes.post('/signup', signup)
authRoutes.post('/login', login)
authRoutes.post("/verify-login-mfa", verifyLoginMFA);

//protected routes

authRoutes.post("/enable-mfa", protect, enableMFA);
authRoutes.post("/verify-mfa", protect, verifyAndEnableMFA);
authRoutes.get('/profile', protect, (req, res) => {
    res.json(req.user)
})

export default authRoutes;
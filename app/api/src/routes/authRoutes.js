import { Router } from "express";
import {register,login,authStatus,logout} from '../controllers/authController'
import passport from 'passport'


const router = Router()

//Registration Route
router.post('/register', register)

//Login Route
router.post('/login', passport.authenticate('local'), login)

//Auth Status Route 
router.get('/status', authStatus)

//Logout Route
router.post('/logout', logout)

export default router
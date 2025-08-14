import express from 'express'
import {registUser, loginUser} from '../controllers/userController.js'

const router = express.Router()


router.post('/register', registUser)

router.post('/login', loginUser)

export default router
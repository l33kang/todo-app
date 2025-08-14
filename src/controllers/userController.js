import asyncHandler from 'express-async-handler'
import User from '../models/userModel.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import Todo from '../models/todosModel.js'

// Helper to generate JWT token
function generateToken(id) {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '48h' });
}

// Register a new user
export const registUser = asyncHandler(async(req, res) => {
    const {email, password} = req.body

    if(!email || !password) {
        res.status(400)
        throw new Error('Both fields are required')
    }

    const userExists = await User.findOne({email})
    if(userExists) {
        res.status(400)
        throw new Error('User already exists')
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await User.create({
        email,
        password: hashedPassword
    })

    if (user) {
        // Create default todo for new user
        const defaultTodo = 'Add your first todo! ^-^';
        await Todo.create({
            title: defaultTodo,
            user: user.id,
            completed: false
        })

        // Generate token and send it back (CRITICAL FIX!)
        const token = generateToken(user.id)

        res.status(201).json({
            token,
            _id: user.id,
            email: user.email
        })
    } else {
        res.status(400)
        throw new Error('Invalid user data')
    }
})

// Login a user
export const loginUser = asyncHandler(async(req, res) => {
    const {email, password} = req.body

    if(!email || !password) {
        res.status(400)
        throw new Error('Both fields are required')
    }

    const user = await User.findOne({email})
    if(user && (await bcrypt.compare(password, user.password))){
        const token = jwt.sign(
            {id: user.id},
            process.env.JWT_SECRET,
            {expiresIn: '48h'}
        )
        res.status(200).json({ token })
    } else {
        res.status(401)
        throw new Error('Invalid email or password')
    }
})

export default {registUser, loginUser}
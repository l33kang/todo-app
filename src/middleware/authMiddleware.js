import asyncHandler from 'express-async-handler'
import jwt from 'jsonwebtoken'


const authMiddleware = asyncHandler(async(req, res, next) => {
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')){
        res.status(401).json({message: 'No token provided'})
    }

    const token = authHeader.split(' ')[1]
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if(err){res.status(401).json({message: 'Invalid or expired token'})}
        req.userId = decoded.id
        next()
    })

})

export default authMiddleware

const bcrypt = require('bcryptjs')

const jwt = require('jsonwebtoken')

const { db } = require('../services/db/db')


const isAdmin = async (req, res, next) => {

    try {
        const authToken = req.headers['authorization']
        const token = authToken && authToken.split(' ')[1]
      
        if (!token) {
            return res.status(401).json({
                error: 'Not allowed',
                message: 'Access denied'
            })
        }

        const decodedUser = jwt.verify(token, process.env.JWT_SECRET)
        const user = await db.raw("SELECT id,email,role FROM users WHERE id = ?", [decodedUser.userId])


        if (user.rows.length === 0) {
            return res.status(401).json({
                error: 'Not allowed',
                message: 'Access denied'
            })
        }
        const currentUser = user.rows[0]

        if (currentUser['role'] === 'admin') {
            next()
        } else {
            return res.status(401).json({
                error: 'Not allowed',
                message: 'Access denied'
            })
        }
    } catch (error) {
        return res.status(401).json({
            error: 'Not allowed',
            message: 'Access denied'+error.message
        })
    }
}



const isDoctorOrAdmin = async (req, res, next) => {

    try {
        const authToken = req.headers['authorization']
        const token = authToken && authToken.split(' ')[1]
      
        if (!token) {
            return res.status(401).json({
                error: 'Not allowed',
                message: 'Access denied'
            })
        }

        const decodedUser = jwt.verify(token, process.env.JWT_SECRET)
        const user = await db.raw("SELECT id,email,role FROM users WHERE id = ?", [decodedUser.userId])


        if (user.rows.length === 0) {
            return res.status(401).json({
                error: 'Not allowed',
                message: 'Access denied'
            })
        }
        const currentUser = user.rows[0]

        if (currentUser['role'] === 'admin' || currentUser['role'] === 'doctor') {
            next()
        } else {
            return res.status(401).json({
                error: 'Not allowed',
                message: 'Access denied'
            })
        }
    } catch (error) {
        return res.status(401).json({
            error: 'Not allowed',
            message: 'Access denied'+error.message
        })
    }
}



const isUser = async (req, res, next) => {

    try {
        const authToken = req.headers['authorization']
        const token = authToken && authToken.split(' ')[1]
      
        if (!token) {
            return res.status(401).json({
                error: 'Not allowed',
                message: 'Access denied'
            })
        }

        const decodedUser = jwt.verify(token, process.env.JWT_SECRET)
        const user = await db.raw("SELECT id,email,role FROM users WHERE id = ?", [decodedUser.userId])


        if (user.rows.length === 0) {
            return res.status(401).json({
                error: 'Not allowed',
                message: 'Access denied'
            })
        }
        const currentUser = user.rows[0]

        if (currentUser['role'] != '') {
            req.user=currentUser
            next()
        }
    } catch (error) {
        return res.status(401).json({
            error: 'Not allowed',
            message: 'Access denied'+error.message
        })
    }
}
module.exports = {
    isAdmin,
    isUser,
    isDoctorOrAdmin
}
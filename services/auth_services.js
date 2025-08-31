const express = require('express')

const bcrypt = require('bcryptjs')

const jwt = require('jsonwebtoken')

const { db } = require('./db/db')



const registerUser = async (req, res) => {
    try {
        const { name, email, role, password } = req.body


        if (email == '' || password == '' || name == '' || role == '' || password == '') {
            return res.status(400).json({
                success: false,
                message: "Some or few fields are empty"
            })
        }

        if (password.length <= 5) {
            return res.status(400).json({
                success: false,
                message: "Password should contain 6 or more characters"
            })
        }

        const excistingUser = await db.raw('SELECT id,name,email,password FROM users WHERE email = ?', [email])

        if (excistingUser.rows.length > 0) {
            return res.status(401).json(
                {
                    success: false,
                    message: "This email address already in use, please chose another"
                }
            )
        }

        const salt = 12
        const hashPassword = await bcrypt.hash(password, salt)

        const result = await db.raw(`INSERT INTO users(name,email,password,role) VALUES(?,?,?,?) 
                                     RETURNING id,name,email,role`, [name, email, hashPassword, role])


        if (result.rows.length > 0) {
            const user = result.rows[0]
            const token = jwt.sign({
                userId: user.id, name: user.name
            }, process.env.JWT_SECRET, { expiresIn: '24h' })

            delete user.password

            res.status(200).json({
                success: true,
                message: 'Register Success',
                token: token,
                user: user
            })
        } else {
            return res.status(500).json(
                {
                    success: false,
                    message: "Internal Server error"
                }
            )
        }


    } catch (error) {
        return res.status(500).json(
            {
                success: false,
            message: "Internal server error - " + error.message
            }
        )
    }
}

const loginUser = async (req, res) => {
    //console.log(req);
    try {
        const { email, password } = req.body

        if (email == '' || password == '') {
            return res.status(400).json({
                success: false,
                message: "email or password is empty"
            })
        }

        // console.log(email)

        const result = await db.raw('SELECT id,name,email,password,role FROM users WHERE email = ?', [email])

        if (result.rows.length === 0) {
            return res.status(401).json(
                {
                    success: false,
                    message: "email or password is incorrect"
                }
            )
        }

        const user = result.rows[0]

        const validPassword = await bcrypt.compare(password, user.password)

        if (!validPassword) {
            return res.status(401).json(
                {
                    success: false,
                    message: "email or password is incorrect"
                }
            )
        } else {
            const token = jwt.sign({
                userId: user.id, name: user.name
            }, process.env.JWT_SECRET, { expiresIn: '24h' })

            delete user.password

            res.status(200).json({
                success: true,
                message: 'Login Success',
                token: token,
                user: user
            })
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error - " + error.message
        })
    }

}

module.exports = {
    loginUser,
    registerUser

}
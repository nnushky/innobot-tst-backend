const express = require('express')

const { db } = require('./db/db')

const bcrypt = require('bcryptjs')


const registerDoctor = async (req, res) => {
    try {
        const { name, email, password, speciality, bio, location, profilePicture } = req.body
        const role = 'doctor'

        if (email == '' || password == '' || name == '' || password == '') {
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

            delete user.password

            const resultdoctor = await db.raw(`INSERT INTO doctors(name,speciality,location,bio,"profilePicture",user_id) VALUES(?,?,?,?,?,?)
                                                RETURNING id,name,speciality,location,bio
                                                `, [name, speciality, location, bio, profilePicture, user.id])

            res.status(200).json({
                success: true,
                message: 'Doctor Registered Success',
                // token: token,
                user: user,
                doctor: resultdoctor.rows[0]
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


module.exports = { registerDoctor }
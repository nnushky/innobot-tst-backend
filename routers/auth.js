const express = require('express')

const {loginUser, registerUser} = require('../services/auth_services')

const router = express.Router()
//Login function
router.post('/login',(req,res)=>{
    return loginUser(req,res)
})

//Register
router.post('/register',(req,res)=>{
    return registerUser(req,res)
})
module.exports = router
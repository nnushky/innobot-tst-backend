const express = require('express')

const {registerDoctor} = require('../services/doctor_services')
const {isAdmin} = require('../middleware/auth')

const router = express.Router()

//Register
router.post('/register',isAdmin,(req,res)=>{
    return registerDoctor(req,res)
})
module.exports = router
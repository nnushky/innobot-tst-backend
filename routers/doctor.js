const express = require('express')

const {registerDoctor,createAppointment, createMedicalRecord} = require('../services/doctor_services')
const {isAdmin,isUser,isDoctorOrAdmin} = require('../middleware/auth')

const router = express.Router()

//Register
router.post('/register',isAdmin,(req,res)=>{
    return registerDoctor(req,res)
})


router.post('/appointment',isUser,(req,res)=>{
    return createAppointment(req,res)
})


router.post('/medical-records',isDoctorOrAdmin,(req,res)=>{
    return createMedicalRecord(req,res)
})
module.exports = router
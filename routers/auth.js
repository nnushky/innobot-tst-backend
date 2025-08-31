const express = require('express')

const {loginUser} = require('../services/auth_services')

const router = express.Router()

router.get('/test',(req,res)=>{
    res.status(200).json({
        status:'working'
    })
})



router.post('/login',(req,res)=>{
  //  console.log(req.body)
    return loginUser(req,res)
})
module.exports = router
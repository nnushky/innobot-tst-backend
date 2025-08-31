const express = require('express')

//Used to load .env file configs
require('dotenv').config()

const app = express()
const port = process.env.PORT || 3002

// Initialize routes

const authRoutes = require('./routers/auth')

app.use('/api/auth',authRoutes)

const setupServer = ()=>{
    app.listen(port,()=>{
        console.log("RUNNING")
    })
}

setupServer()

module.exports=app
const express = require('express')

const {connectdb} = require('./services/db/db')

//Used to load .env file configs
require('dotenv').config()

const app = express()
const port = process.env.PORT || 3002

// Initialize routes
app.use(express.json({limit:'20mb'}))
app.use(express.urlencoded({extended:true,limit:'20mb'}))
const authRoutes = require('./routers/auth')
const doctorRoutes = require('./routers/doctor')

app.use('/api/auth',authRoutes)
app.use('/api/doctor',doctorRoutes)

const setupServer = async()=>{
    await connectdb()
    app.listen(port,()=>{
        console.log("RUNNING")
    })
}

setupServer()

module.exports=app
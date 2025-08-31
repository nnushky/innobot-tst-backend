const express = require('express')

const bcrypt=require('bcryptjs')

const jwt = require('jsonwebtoken')

const {db}=require('./db/db')



const registerUser = (params)=>{

}

const loginUser = async (req,res)=>{
    //console.log(req);
    try{
        const {email,password} = req.body

        if(email=='' || password==''){
            return res.status(400).json({
                success:false,
                message: "email or password is empty"
            })
        }

        // console.log(email)

        const result = await db.raw('SELECT id,name,email,password FROM users WHERE email = ?',[email])

        if(result.rows.length===0){
            return res.status(401).json(
                {
                    success:false,
                    message:"email or password is incorrect"
                }
            )
        }
        
        const user = result.rows[0]

        const validPassword = await bcrypt.compare(password,user.password)

        if(!validPassword){
            return res.status(401).json(
                        {
                            success:false,
                            message:"email or password is incorrect"
                        }
                    )
        }else{
            const token = jwt.sign({
                userId:user.id,name:user.name
            },process.env.JWT_SECRET,{expiresIn: '24h'})

            delete user.password

            res.status(200).json({
                success:true,
                message:'Login Success',
                token:token,
                user:user
            })
        }
    }catch (error){
        return res.status(500).json({
                success:false,
                message: "Internal server error - "+error.message
            })
    }

}

module.exports={
    loginUser,

}
const express = require("express")
const { Users } = require("../models/User")
const jwt = require("jsonwebtoken")
const validator = require("validator")
const bcrypt = require("bcryptjs")

//sign Up
const register = async(req,res) =>{
    try {
        const {Username,email,password,role,name} = req.body
        const foundEmail = await Users.findOne({email})
        const foundUsername = await Users.findOne({Username})

        if(!validator.isEmail(email)){
            throw new Error("Invalid Email")
        }
        if(!validator.isStrongPassword(password)){
            throw new Error("Password is too weak")
        }

        if(foundEmail){
            throw new Error("Email Already Registered")
        }
        if(foundUsername){
            throw new Error("Username already taken")
        }

        const hashedpassword = await bcrypt.hash(password,10)

        await Users.create({
            name : name,
            Username : Username,
            password : hashedpassword,
            email : email,
            role : role
        })
        res.status(201).json({
            success : true,
            message : "Registration Successfull"
        })

    } catch (error) {
        res.status(400).json({
            success : false,
            message : error.message
        })
    }
}

//Login
const login = async(req,res) =>{
    try {
        const {Username,password,email} = req.body

        const foundUser = await Users.findOne({
            $or : [
                {Username},
                {email}
            ]
        })

        if(!foundUser){
            throw new Error("Invalid Credentials")
        }

        const correctPassword = await bcrypt.compare(password,foundUser.password)

        if(!correctPassword){
            throw new Error("Invalid Password")
        }
        
        const token = jwt.sign({
            id : foundUser._id
        },process.env.JWT_SECRET)

        res.cookie("token",token,{
            maxAge : 60 * 60 * 1000
        }).status(200).json({
            success : true,
            message : "Login Successfull"
        })

    } catch (error) {
        res.status(400).json({
            success : false,
            message : error.message
        })
    }
}

//logout
const logout = async(req,res) =>{
    try {
        res.cookie("token","",{
            maxAge : 0
        }).status(200).json({
            success : true,
            message : "User LoggedOut Successfully"
        })
    } catch (error) {
        res.status(400).json({
            success : false,
            message : error.message
        })
    }
}

//change Password
const changePassword = async(req,res) =>{
    try {
        const {email,Username,password,newPassword} = req.body

        const foundUser = await Users.findOne({
            $or : [
                {email},
                {Username}
            ]
        })

        
        const verify = await bcrypt.compare(password,foundUser.password)
        if(!verify){
            throw new Error("Invalid Password")
        }

        if(!validator.isStrongPassword){
            throw new Error("Enter a Strong New Password")
        }
        
        const hashPassword = await bcrypt.hash(newPassword,10)
        foundUser.password = hashPassword

        await foundUser.save()

        res.status(201).json({
            success : true,
            message : "Password Changed Successfully"
        })
    } catch (error) {
        res.status(400).json({
            success : false,
            message : error.message
        })
    }
}


module.exports = {
    register,
    login,
    logout,
    changePassword
}
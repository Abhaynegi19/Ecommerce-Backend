const jwt = require("jsonwebtoken")
const {Users} = require("../models/User")

const isLoggedIn = async(req,res,next) =>{
    try {
        const {token} = req.cookies
        if(!token){
            throw new Error("Token Expired")
        }

        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        const foundUser = await Users.findById(decoded.id)

        if(!foundUser){
            throw new Error("Please Login First")
        }
        req.user = foundUser
        next()
    } catch (error) {
        res.status(401).json({
            success : false,
            message : error.message
        })
    }
}

module.exports = isLoggedIn
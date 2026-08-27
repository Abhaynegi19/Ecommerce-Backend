const express = require("express")
const isLoggedIn = require("../middleware/auth.middleware")
const router = express.Router()

router.post("",isLoggedIn,AddToCart)



module.exports = {
    cartRouter : router
}
const express = require("express")
const router = express.Router()
const isLoggedIn = require("../middleware/auth.middleware")
const isAdmin = require("../middleware/admin.middleware")
const {createProducts , ViewProducts , UpdateProduct, DeleteProduct} = require("../controllers/product.controller")

router.post("/",isLoggedIn,isAdmin,createProducts)
router.get("/",isLoggedIn,ViewProducts)
router.put("/",isLoggedIn,isAdmin,UpdateProduct)
router.delete("/",isLoggedIn,isAdmin,DeleteProduct)

module.exports = {
    productRouter : router
}
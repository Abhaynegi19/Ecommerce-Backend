const Products = require("../models/Products")


const createProducts = async (req, res) => {
    try {

        const {
            name,
            price,
            category,
            stock,
            description,
            images,
            AverageRating,
            isActive
        } = req.body

        if (!name || !price || !category || stock === undefined) {
            throw new Error("Enter all Fields")
        }

        const foundUser = req.user

        await Products.create({
            name,
            price,
            category,
            stock,
            description,
            images,
            AverageRating,
            isActive,
            authorId: foundUser._id
        })

        res.status(201).json({
            message: "Product Added Successfully",
            success: true
        })

    } catch (error) {

        res.status(400).json({
            message: error.message,
            success: false
        })
    }
}


const ViewProducts = async (req, res) => {
    try {

        const { id } = req.params

        const foundProduct = await Products.findById(id)

        if (!foundProduct) {
            throw new Error("Product not found")
        }

        res.status(200).json({
            success: true,
            message: "Product fetched successfully",
            product: foundProduct
        })

    } catch (error) {

        res.status(404).json({
            success: false,
            message: error.message
        })
    }
}


const UpdateProduct = async (req, res) => {
    try {

        const {
            name,
            price,
            category,
            stock,
            description,
            images,
            AverageRating,
            isActive
        } = req.body

        const { id } = req.params

        const foundProduct = await Products.findById(id)

        if (!foundProduct) {
            throw new Error("Product Not Found")
        }

        foundProduct.name = name
        foundProduct.price = price
        foundProduct.category = category
        foundProduct.stock = stock
        foundProduct.description = description
        foundProduct.images = images
        foundProduct.AverageRating = AverageRating
        foundProduct.isActive = isActive

        await foundProduct.save()

        res.status(200).json({
            success: true,
            message: "Product Updated",
            product: foundProduct
        })

    } catch (error) {

        res.status(404).json({
            success: false,
            message: error.message
        })
    }
}


const DeleteProduct = async (req, res) => {
    try {

        const { id } = req.params

        const foundProduct = await Products.findById(id)

        if (!foundProduct) {
            throw new Error("Product not found")
        }

        await Products.findByIdAndDelete(id)

        res.status(200).json({
            success: true,
            message: "Product Deleted Successfully"
        })

    } catch (error) {

        res.status(404).json({
            success: false,
            message: error.message
        })
    }
}


module.exports = {
    createProducts,
    ViewProducts,
    UpdateProduct,
    DeleteProduct
}
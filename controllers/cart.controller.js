const { Cart } = require("../models/cart")
const Products = require("../models/Products")

const AddToCart = async (req, res) => {
    try {

        const { productId, quantity } = req.body

        const userId = req.user._id

        // Check product
        const product = await Products.findById(productId)

        if (!product) {
            throw new Error("Product not found")
        }

        // Check stock
        if (product.stock < quantity) {
            throw new Error("Not enough stock")
        }

        // Find user's cart
        let cart = await Cart.findOne({
            authorId: userId
        })

        // If cart doesn't exist
        if (!cart) {

            cart = await Cart.create({
                authorId: userId,

                items: [
                    {
                        product: productId,
                        quantity: quantity || 1
                    }
                ]
            })

        }

        // If cart already exists
        else {

            const existingItem = cart.items.find(
                item => item.product.toString() === productId
            )

            // Product already in cart
            if (existingItem) {

                existingItem.quantity += quantity || 1

            }

            // Product not in cart
            else {

                cart.items.push({
                    product: productId,
                    quantity: quantity || 1
                })

            }

            await cart.save()
        }

        res.status(201).json({
            success: true,
            message: "Product Added To Cart Successfully",
            cart
        })

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        })

    }
}

const RemoveFromCart = async(req,res) =>{

}

module.exports = {
    AddToCart,
    RemoveFromCart
}
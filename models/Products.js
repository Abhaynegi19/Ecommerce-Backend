const mongoose = require("mongoose")

const ProductSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },

    images: [
        {
            type: String
        }
    ],

    isActive: {
        type: Boolean,
        default: true
    },

    averageRating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },

    stock: {
        type: Number,
        default: 0,
        min: 0
    },

    authorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }

}, {
    timestamps: true
})

const ProductModel = mongoose.model("Products", ProductSchema)

module.exports = {
    Products: ProductModel
}
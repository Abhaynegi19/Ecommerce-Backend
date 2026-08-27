const mongoose = require("mongoose")

const cartSchema = mongoose.Schema({
    items : [
        {
            product : {
                type : mongoose.Schema.Types.ObjectId,
                ref : "Products",
                required : true
            },
            quantity : {
                type : Number,
                required : true,
                min : 1,
                default : 1
            }
        }    
    ],
    authorId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Users",
        required : true
    }
})

const model = mongoose.model("cartModel",cartSchema)
module.exports = {
    Cart : model
}

const mongoose = require("mongoose")

const CategorySchema = mongoose.Schema({
    name : {
        type : String,
        require : true,
        unique : true
    },
    description : {
        type : String
    }

},{
    timestamps : true
})

const CategoryModel = mongoose.model("Category",CategorySchema)

module.exports = {
    Category : CategoryModel
}

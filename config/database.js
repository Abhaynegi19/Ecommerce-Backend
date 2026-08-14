const mongoose = require("mongoose")

const connectDB = async() =>{
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("DATABASE CONNECTED SUCCESSFULY")

    } catch (error) {
        console.log("CONNECTION FAILED",error.message)
        process.exit(1)
    }
}

module.exports = {
    connectDB
}
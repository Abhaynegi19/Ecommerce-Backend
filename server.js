const app = require("./app");
const { connectDB } = require("./config/database");
require("dotenv").config();

connectDB()

app.listen(process.env.PORT,() =>{
    console.log("Server is running")
})


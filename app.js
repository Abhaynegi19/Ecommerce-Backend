const cookieParser = require("cookie-parser")
const express = require("express")
const cors = require("cors")
const {authRouter} = require("./routes/auth.route")

const app = express()
app.use(express.json())
app.use(cookieParser())

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.get("/",(req,res) =>{
    res.json({
        success : true,
        message : "E-commerce backend running"
    })
})

app.use("/api/auth",authRouter)

module.exports = app

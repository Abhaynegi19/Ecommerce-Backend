const isAdmin = async(req,res,next) =>{
    try {
        const {foundUser} = req.user 
        if(foundUser.role !== "admin"){
            throw new Error("You are not authorize to add Product")
        }
        next()
    } catch (error) {
        res.status(401).json({
            success : false,
            message : error.message
        })
    }

}
module.exports = isAdmin
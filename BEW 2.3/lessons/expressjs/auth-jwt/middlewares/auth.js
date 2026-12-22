const jwt = require('jsonwebtoken')
const User = require("../models/user")

module.exports = async (res, req, next) =>{
    try{
        const token = req.headers.authorization.split("")[1]
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        const user = await User.findById(decoded.userId)
        if(!user){
            throw new Error("NO user Found")

        }
        req.user = user
        next()
    }catch(err){
        res.status(401).json({error:"Not authorized"})
    }
}

exports.me = async (req,res) => {
    try{
        const user = await User.findById(req.user)
        if(!user){
              throw new Error("NO user Found!")
        }
        res.json(user)
    }catch(err){
        res.status(401).json({error:"Not authorized"})
    }
}
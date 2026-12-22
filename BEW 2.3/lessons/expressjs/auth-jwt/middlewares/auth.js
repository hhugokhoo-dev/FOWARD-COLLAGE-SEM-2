const jwt = require('jsonwebtoken')
const User = require("../models/user")

module.exports = async (req, res, next) =>{
    try{
        const token = req.headers.authorization.split(" ")[1]
                //  0 will get bearer, 1 get token 
        // check on postman , under request -> Headers, there should be hidden headers and open it 
        // It has a value of 'Bearer  <your_token>',with the space in between   
        // The code above is to access the authorization field in the request headers
        // and the split the value of string into 2 parts -> Bearer and <your_token>
        // It's split using the space in between them , so [0] is Bearer , and [1] is your token


        const decoded = jwt.verify(token,process.env.JWT_SECRET) 
        // we use jwt.verify to decode our token 
        // Must supplement the JWT_SECRET to make sure that this token did come from the same applicstion
        // Basically , have to make sure this token come from us , and not form others

        const user = await User.findById(decoded.userId)
        // Inside decode variable, you have userId inside, so you can use that to identify your User by calling 
        // Mongoose to get the data from MongoDB, match by user's ID

        if(!user){
            throw new Error("NO user Found")

        }
        req.user = user // Append the user object into your request -> so that it can be
        //  used in the 'next()' function
        next()
    }catch(err){
        res.status(401).json({error:"Not authorized"})
    }
}


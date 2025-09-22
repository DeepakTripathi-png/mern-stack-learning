const jwt = require("jsonwebtoken")

const verifyToken=async(req,res)=>{
    try{
       const token = req.body.token
       const data = await jwt.verify(token,process.env.JWT_SECRET)
       res.status(200).json(data)
    }catch(err){
        res.status(500).json(err.message)
    }
}

module.exports={
    verifyToken
}
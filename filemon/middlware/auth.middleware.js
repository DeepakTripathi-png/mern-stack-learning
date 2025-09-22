const jwt = require("jsonwebtoken")

const Authrization=(req,res,next)=>{
    try{
        const {authrization} = req.headers
       
        if(!authrization)
         return  res.status(401).json({message:"Invalid Request"})
      
        const [type,token] = authrization.split(" ")
      
        if(type !== "Bearer")
         return   res.status(401).json({message:"Invalid Request"})
          
        const user = jwt.verify(token,process.env.JWT_SECRET)
        
        req.user = user
        next()
    }catch(err){
        res.status(401).json({message:"Invalid Request"})
    }

} 



module.exports = {Authrization}
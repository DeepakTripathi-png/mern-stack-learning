
const { getMessage, type } = require("./common")
const queryString = require('querystring') 

const createUser=(req,res,userCollection)=>{

    try{
        
        let payload = ''

        req.on('data',(chunks)=>{
            payload = payload + chunks.toString()
        })

       
        req.on('end', async()=>{
            const data = queryString.parse(payload)
            data.createdAt = new Date()
            await userCollection.insertOne(data)
            res.writeHead(200,type)
            res.end(JSON.stringify(data))
        })
    }
    catch(err){
        const  message = getMessage(err.message)
        res.writeHead(500,type)
        res.end(message)

    }


}


const fetchUser= async(req,res,userCollection)=>{

     try{
        const users = await userCollection.find().sort({'createdAt':-1}).toArray()
        res.writeHead(200,type)
        res.end(JSON.stringify(users))
     }
     catch(err){
        const message = getMessage(err.message)
        res.writeHead(200,type)
        res.end(message)
     }

} 

const updateUser=(req,res,userCollection)=>{
    try{

     }
     catch(err){
        const message = getMessage(err.message)
        res.writeHead(200,type)
        res.end(message)
     }

}

const deleteUser=(req,res,userCollection)=>{
    try{

     }
     catch(err){
        const message = getMessage(err.message)
        res.writeHead(200,type)
        res.end(message)
     }

}


module.exports={
    createUser,
    fetchUser,
    updateUser,
    deleteUser
}
const http = require('http')
const {MongoClient} = require('mongodb')
const {type,getMessage} = require('./modules/common')
const {createUser,fetchUser,updateUser,deleteUser} = require('./modules/user')
let db = null

MongoClient.connect('mongodb://127.0.0.1:27017')

.then((client)=>{
    db = client.db('ecom')
})

.catch((err)=>{
   console.log("Database connection failed")
   process.exit(0)
})



const server = http.createServer(async(req,res)=>{
  const url = req.url
  const method = req.method



  if(url !== '/user' ){
    const message = getMessage("Endpoint not found")
    res.writeHead(404,type)
    res.end(message)
    return
  }

  if(!db){
    const message = getMessage("Database initialization failed")
    res.writeHead(500,type)
    res.end(message)
  }

  const userCollection = db.collection('users')

  if(method === "POST") createUser(req,res,userCollection)

  if(method === "GET" ) fetchUser(req,res,userCollection)

  if(method === "PUT") updateUser(req,res,userCollection)

  if(method === "DELETE") deleteUser(req,res,userCollection)

     
})

server.listen(8080)
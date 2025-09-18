const mongo = require('mongodb').MongoClient    
const http = require('http')
const { type } = require('./modules/common')
const { createProduct, fetchProduct, updateProduct, deleteProduct } = require('./modules/product')
let db = null

mongo.connect("mongodb://localhost:27017")

.then((client)=>{
     db = client.db('myntra')
})

.catch((err)=>{
   console.log("Connection Failled" + err.message)
   process.exit(0)
})

const server = http.createServer((req,res)=>{
    const url = req.url
    const method = req.method

    if(url !== "/product"){
        res.writeHead(404,type)
        res.end(JSON.stringify({message:"Endpoint Not Found"}))
        return
    }

    if(method !== "GET" && method !== "POST" && method !== "PUT" && method !== "DELETE" )
    {
        res.writeHead(404,type)
        res.end(JSON.stringify({message:"Method not allowed"}))
        return 
    }

    if(!db){
        res.writeHead(500,type)
        res.end(JSON.stringify({message:"DB connection failed"}))
        return
    }

    const productCollection = db.collection("product")

    if(method === "POST"){
        createProduct(req,res,productCollection)
    }

    if(method === "GET"){
        fetchProduct(req,res,productCollection)
    }

    if(method === "PUT"){
        updateProduct(req,res,productCollection)
    }

    if(method == "DELETE"){
        deleteProduct(req,res,productCollection)
    }

    
    
     
})


server.listen(8080)
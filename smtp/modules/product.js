const { json } = require('express')
const { ObjectId } = require('mongodb')

let db = null
const mongo = require('mongodb').MongoClient
mongo.connect('mongodb://localhost:27017')  


.then((client)=>{
     db = client.db("smtp")
})

.catch((err)=>{
    console.log("Database connection error")
    console.log(err.message)
    process.exit(0)
})


const createProduct=async (req,res)=>{
    const payload = req.body
    const Product = db.collection('products')
    await Product.insertOne(payload)
    res.status(200).json(payload)
}

const fetchProduct= async(req,res)=>{
    const Product = db.collection('products')
    const products = await Product.find().toArray()
    res.status(200).json(products)
}

const updateProduct= async(req,res)=>{
   const {id}= req.params
   const payload = req.body
   const Product = db.collection('products')
   await Product.updateOne({_id:new ObjectId(id) },{$set:{payload}})
   res.status(200).json(payload)
}

const deleteProduct=async(req,res)=>{
   const {id} = req.params
   const Product = db.collection('products')
   await  Product.deleteOne({_id:new ObjectId(id)})
   res.status(200).json({message:"Deleted successfully"})
}

module.exports={
    createProduct,
    fetchProduct,
    updateProduct,
    deleteProduct
}
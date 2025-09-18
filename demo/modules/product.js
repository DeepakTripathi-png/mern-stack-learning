const { ObjectId } = require("mongodb")
const { type } = require("./common")

const createProduct= async(req,res,productCollection)=>{
    const payload ={
        name : "Red Shirt",
        price : "2000",
        discount : "10%"
    }
   await productCollection.insertOne(payload)
   res.writeHead(200,type)
   res.end(JSON.stringify(payload)) 
}

const fetchProduct=async(req,res,productCollection)=>{
  const products = await  productCollection.find().toArray()
  res.writeHead(200,type)
  res.end(JSON.stringify(products))
}

const updateProduct= async(req,res,productCollection)=>{
   const payload = {
      name : "white shirt",
      price : "200"
   }
   await productCollection.updateOne({_id: new ObjectId('68b7311a01344340969cee2e')},{$set:payload})
   res.writeHead(200,type)
   res.end(JSON.stringify(payload))
}

const deleteProduct=(req,res,productCollection)=>{
   productCollection.deleteOne({_id : new ObjectId('68b7311a01344340969cee2e')})
   res.writeHead(200,type)
   res.end(JSON.stringify({messge:"Products Deleted Successfully"}))
}

module.exports={
    createProduct,
    fetchProduct,
    updateProduct,
    deleteProduct
}
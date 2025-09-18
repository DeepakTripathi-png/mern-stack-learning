const ProductSchema = require('../schema/product.shema')

const createProduct= async(req,res)=>{
  const product =   await  ProductSchema.create(req.body)
  res.status(200).json(product)
}

const fetchProduct=async(req,res)=>{     
   const users =await ProductSchema.find()
   res.status(200).json(users)
}

const updateProduct= async(req,res)=>{
   const {id}= req.params
   const user = await ProductSchema.findByIdAndUpdate(id,req.body,{new:true})
   res.status(200).json(user)
}

const deleteProduct=async(req,res)=>{
   const {id} = req.params
   const user = await ProductSchema.findByIdAndDelete(id)
   res.status(200).json(user)
}

module.exports={
    createProduct,
    fetchProduct,
    updateProduct,
    deleteProduct
}
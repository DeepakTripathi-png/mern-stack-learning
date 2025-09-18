const {Schema, model} = require('mongoose')

const ProductSchema = new Schema({
     name :String,
     price : Number,
     discount : Number
},{timestamps:true})

const ProductModel = model('Product',ProductSchema)
module.exports = ProductModel
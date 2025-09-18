const mongoose = require('mongoose')
mongoose.connect('mongodb://127.0.0.1:27017/demoone')

const express = require('express')
const app = express()
const {createProduct,fetchProduct,updateProduct,deleteProduct} = require('./module/product.module')
app.listen(8080)

app.use(express.json())
app.use(express.urlencoded({extended:false}))

app.get('/product',fetchProduct)
app.post('/product',createProduct)
app.put('/product/:id',updateProduct)
app.delete('/product/:id',deleteProduct)


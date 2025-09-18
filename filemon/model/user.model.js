const {Schema,model} = require("mongoose")
const bcrypt = require('bcrypt')

const UserSchema = new Schema({
    fullname :{
        type : String,
        required : true,
        trim : true,
        lowercase : true
    },
    mobile : {
        type : String,
        required : true,
        trim : true
    },
    email :{
        type : String,
        required : true,
        trim : true,
        match : [
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            'Invalid email'
        ]
    },
    password : {
        type : String,
        required : true,
        trim : true
    }

},{timestamps:true})

UserSchema.pre('save',async function(next){
   const count = await model('User').countDocuments({mobile:this.mobile})
   if(count > 0)
     throw next(new Error("Mobile number already exist"))

   next()
})

UserSchema.pre('save',async function(next){
  const count =  await model('User').countDocuments({email:this.email})
  if(count > 0)
     throw next(new Error("Email already exits"))

  next()  
})


UserSchema.pre('save',async function(next){
    const encryptedPassword = await bcrypt.hash(this.password.toString(),12)
    this.password = encryptedPassword
    next()
})


const UserModel = model('User',UserSchema)
module.exports= UserModel
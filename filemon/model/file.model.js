const {Schema,model} = require("mongoose")

const FileSchema = new Schema({
    filename : {
        type : String,
        trim : true,
        required : true,
        lowercase : true
    },
    path : {
        type : String,
        trim : true,
        required : true,
        lowercase : true
    },
    type :{
        type : String,
        trim : true,
        required : true,
        lowercase : true
    },
    size : {
        type : Number,
        required : true
    }
},{timestamps:true})

const FileModel = model("File",FileSchema)
module.exports = FileModel
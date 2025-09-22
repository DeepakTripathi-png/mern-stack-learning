const {Schema,model} = require("mongoose")

const ShareSchema = new Schema({
    from : {
        type : Schema.Types.ObjectId,
        ref : "User",
        required : true
    },

    to : {
        type : String,
         require : true
    } ,

    file : {
        type : Schema.Types.ObjectId,
        ref : "file",
        required : true
    }


},{timestamps:true})

const ShareModel = model('Share',ShareSchema)
module.exports = ShareModel 
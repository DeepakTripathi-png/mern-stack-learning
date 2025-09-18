const type=()=>{
   return {
    "Content-Type" : "application\josn"
   }
}

const getMessage=(msg)=>{
    return JSON.stringify({
       message:msg  
    })
}


module.exports={
    type,
    getMessage
}
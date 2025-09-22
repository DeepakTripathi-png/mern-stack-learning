

axios.defaults.baseURL = SERVER

const toast = new Notyf({
            position : {x:'center',y:'top'}
        })

const getToken=()=>{
   const options = {
      headers:{
         Authrization : `Bearer ${localStorage.getItem("authToken")}`
      }
   }
   return options
}        

window.onload=()=>{
     fetchFile()
}        

const logout=()=>{
    localStorage.clear()
    location.href = "/login"
}




const toggleDrawer=()=>{
    const drawer = document.getElementById("drawer")
    const rightValue = drawer.style.right
    if(rightValue=="0px"){
       drawer.style.right = "-33.33%"
    }else{
       drawer.style.right = "0px"
    }
}

const uploadFile=async (e)=>{
    try{
        e.preventDefault()
        const progress=  document.getElementById("progress")
        const uploadbtn = document.getElementById("upload-btn")
        const form = e.target
        const formdata = new FormData(form)
        //validating file size
         const file = formdata.get("file")
         const size = getSize(file.size)
         if(size > 200)
            return toast.error("File size is too lorge max 200Mb allowed")

        
        const options = {
           onUploadProgress:(e)=>{
            const loaded = e.loaded
            const total = e.total
            const percentValue = Math.floor((loaded*100)/total)
            progress.style.width = percentValue+"%"
            progress.innerHTML = percentValue+"%"

           },  
           ...getToken()
        }
        uploadbtn.style.disable= true
        const {data} = await  axios.post('api/file',formdata,options)
        toast.success(`${data.filename} file uploaded successfully`)
        fetchFile()
       
        progress.style.width = 0
        progress.innerHTML = ''
        form.reset()
        toggleDrawer()
    }catch(err){
        toast.error(err.response?err.response.data.message:err.message)
    }finally{
         uploadbtn.style.disable= false
    }
   
}

const getSize=(size)=>{
    const mb = (size/1000)/100
    return mb.toFixed(1)
}

const fetchFile= async ()=>{
    try{
    
     const {data} =await axios.get('api/file',getToken())
     const table = document.getElementById('files-table')
      table.innerHTML=''
     for(let file of data){
        const ui = `   <tr class="text-gray-500 border-b border-b-gray-100">
                <td class="py-4 pl-6 capitalize">${file.filename}</td>
                <td class="capitalize">${file.type}</td>
                <td>${getSize(file.size)} Mb</td>
                <td>${moment(file.createdAt).format('DD-MMM hh:mm A')}</td>
                <td>
                  <div class="space-x-3">
                    <button class="bg-rose-400 px-2 py-1 text-white hover:bg-rose-600 rounded" onclick="deleteFile('${file._id}',this)">
                       <i class="ri-delete-bin-4-line"></i>
                    </button>

                    <button class="bg-green-400 px-2 py-1 text-white hover:bg-green-600 rounded" onclick="downloadFile('${file._id}','${file.filename}',this)">
                       <i class="ri-download-line"></i>
                    </button>

                    <button class="bg-yellow-400 px-2 py-1 text-white hover:bg-yellow-600 rounded" onclick="openModelForShare('${file._id}','${file.filename}')">
                       <i class="ri-share-line"></i>
                    </button>
                 </div>
                </td>
              </tr>`
              table.innerHTML += ui
     }
    
    }catch(err){
       toast.error(err.response?err.response.data.message:err.message) 
    }
}


const deleteFile= async (id,button)=>{
    try{
       button.innerHTML = '<i class="fa fa-spinner fa-spin"></i>'
       button.disabled = true
       await axios.delete(`api/file/${id}`,getToken())
       toast.success("File Deleted successfully")
       fetchFile()
    }catch(err){
     toast.error(err.response?err.response.data.message:err.message)    
    }finally{
       button.innerHTML = '<i class="ri-delete-bin-4-line"></i>'
       button.disabled = false 
    }
}



const downloadFile =async(id,filename,button)=>{
  
   try{
      button.innerHTML = '<i class="fa fa-spinner fa-spin"></i>'
      button.disabled = true
      const options = {
        responseType : 'blob',
        ...getToken()
      }
      const {data}= await axios.get(`api/file/download/${id}`,options)
      const ext = data.type.split('/').pop()
      const url = URL.createObjectURL(data)
      const a = document.createElement("a")
      a.href = url 
      a.download =`${filename}.${ext}`
      a.click()
      a.remove()
      
   }catch(err){
      if(!err.response)
         return toast.error(err.message)

      const error = await (err.response.data).text()
      const {message} = JSON.parse(error)
      toast.error(message)
   }
   finally{
      button.innerHTML = '<i class="ri-download-line"></i>'
      button.disabled = false
   }
}


const openModelForShare=(id,filename)=>{
    new Swal({
        showConfirmButton : false,
        html : `
         <form class="text-left flex flex-col gap-6" onsubmit="shareFile('${id}',event)">
          <h1 class="font-medium text=black tex-2xl">Email id</h1>
          <input type="email" required class="border border-gray-300 w-full p-3 rounded" placeholder="mail@gmail.com" name="email" />
          <button id="send-button" class="bg-indigo-400 text-white rounded py-3 px-8 w-fit font-medium hover:bg-indigo-600 ">Send</button>
          <div class="flex-items-center gap-2">
            <p class="text-gray-500">You are sharing - </p>
            <p class="text-green-400 font-medium">${filename}</p>
          </div>
         </form> 
        `
    })
}

const shareFile=async(id,e)=>{
     const sendButton = document.getElementById("send-button")
     const form = e.target
    try{
     e.preventDefault()
     sendButton.disabled = true
     sendButton.innerHTML = `
       <i class="fa fa-spinner fa-spin mr-2"></i>
       Processing
     `
  
     const email =form.elements.email.value.trim()
     const fileId = id
     const payload= {
        email : email,
        fileId : fileId
     }
      await axios.post('/api/share',payload,getToken())
      toast.success("File send successfully")
     
    }catch(err){
        toast.error(err.reponse?err.response.data.message:err.message)
    }finally{
     Swal.close()
    }
}
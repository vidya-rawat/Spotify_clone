const mongoose=require("mongoose")
 
async function connectdb(){
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("database connected")
    }catch(err){
        console.error("error occured",err);
    }
}

module.exports=connectdb;
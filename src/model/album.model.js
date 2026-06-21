const mongoose=require("mongoose")

const albumschema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    musics:[
        {   
            type:mongoose.Schema.Types.ObjectId,
            ref:"music"
        }
    ],
    artist:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"spotify",
        required:true
    }
})

const musicmodel=mongoose.model("album",albumschema)
module.exports=musicmodel
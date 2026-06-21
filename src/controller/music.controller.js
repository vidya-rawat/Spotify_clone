const musicmodel=require("../model/music.model")
const jwt=require("jsonwebtoken")
const musicupload=require("../services/storage")
const albummodel=require("../model/album.model")
const { decodedTextSpanIntersectsWith } = require("typescript")



async function createmusic(req,res){
    const{title}=req.body;
    const file=req.file

    const result=await musicupload(file.buffer.toString('base64'))

    const music=await musicmodel.create({
        uri:result.url,
        title,
        artist:req.user.id
    })

    res.status(201).json({
        message:"music creatted successfully",
        music:{
            id:music._id,
            usi:music.uri,
            title:music.title,
            artist:music.artist
        }
    })
}

async function createalbum(req,res){
    const {title,musicids}=req.body;

    const album=await albummodel.create({
        title,
        artist:req.user.id,
        musics:musicids
    })

    res.status(201).json({
        message:"created successfully",
        album:{
            id:album._id,
            title:album.title,
            artist:album.artist,
            musics:album.music
        }
    })   

}
async function getall(req,res){
    const musics=await musicmodel.find().populate("artist")

    res.status(200).json({
        message:"music fetched successfully",
        musics:musics
    })
}

async function getallalbum(req,res){

    const albums=await musicmodel.find().populate("artist" , "username email")

    res.status(200).json({
        message:"fetched successfully",
        album:albums
    })

}
module.exports={createmusic,createalbum,getall,getallalbum}
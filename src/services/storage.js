const imagekit=require("@imagekit/nodejs")

const imagekitclient=new imagekit({
    privateKey:process.env.PRIVATE_KEY
})

async function uploadfile(file){
    const res=await imagekitclient.files.upload({
        file,
        fileName:"music"+Date.now(),
        folder:"spotify_clone"
    })

    

    return res
}

module.exports=uploadfile;
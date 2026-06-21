const jwt=require("jsonwebtoken")
const model=require("../model/model")
const bcrypt=require("bcryptjs")
const cookie=require("cookie-parser")

async function registeruser(req,res){
    const {username,email,password,role="user"}=req.body

    const isuserexist=await model.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(isuserexist){
        return res.status(409).json({
            message:"user already exist"
        })
    }
    
    const hash=await bcrypt.hash(password,10)

    const user=await model.create({
        username,
        email,
        password:hash,
        role
    })
    
   
    const token=jwt.sign({
        id:user._id,
        role:user.role
    },process.env.JWT_SECRET)

    res.cookie("token",token)
    
    res.status(201).json({
        message:"user registered successfully",
        user:user
    })
}

async function login(req,res){
    const{username,email,password}=req.body;

    const user=await model.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(!user){
        return res.status(401).json({
            message:"invalid credential"
        })
    }

    const ispasswordvalid=await bcrypt.compare(password,user.password)

    if(!ispasswordvalid){
        return res.status(201).json({
            message:"password wrong"
        })
    }

    const token=jwt.sign({
        id:user._id,
        role:user.role
    },process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(200).json({
        message:"user logged in successfully",
        user:user
    })
}
async function logout(req,res){
    res.clearCookie("token")
    res.status(200).json({message:"user logged out successfully"})
}

module.exports={
    registeruser,
    login,
    logout
}
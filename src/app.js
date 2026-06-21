const express=require("express")
const cookieparser=require('cookie-parser')
const authroute=require("./routes/auth.routes")
const musicroutes=require("./routes/music.routes")
const app=express()
app.use(express.json());
app.use(cookieparser());


app.use('/api/auth',authroute)
app.use('/api/auth',musicroutes)


module.exports=app
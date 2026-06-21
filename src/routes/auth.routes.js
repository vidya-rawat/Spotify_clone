const express=require('express')
const controller=require("../controller/control")
const router=express.Router()

router.post("/register",controller.registeruser)
router.post("/login",controller.login)
router.post("/logout",controller.logout)
module.exports=router
const express=require("express")
const router=express.Router()

const multer=require("multer");
const upload=multer({storage:multer.memoryStorage()})

const musiccontroller=require("../controller/music.controller")
const authmiddleware=require("../middleware/auth.middleware");
const { skipMiddlewareFunction } = require("mongoose");



router.post('/upload',authmiddleware.authartist,upload.single("music"),musiccontroller.createmusic)
router.post("/createalbum",authmiddleware.authartist,musiccontroller.createalbum)

router.get('/getall',authmiddleware.authuser,musiccontroller.getall)

router.get('/album',authmiddleware.authuser,musiccontroller.getallalbum);
module.exports=router
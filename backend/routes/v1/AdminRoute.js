import express from "express"
import { registerAdmin,adminLoggin } from "../../controllers/admin.controller.js";


const route = express.Router();



route.post("/",registerAdmin)
route.get("/",adminLoggin)




export default route;;
import express from "express";
import { registerUser,userLogin } from "../../controllers/user.controller.js";
import jwtAuth from "../../services/jwtAuthentication.js";


const route = express.Router();




route.post("/register",registerUser)
route.get("/login",jwtAuth,userLogin)

export default route;

import express from "express";
const authRoutes=express.Router();
import {  signup,login, checkLoginStatus,destroyLoginStatus } from "../controller/authController.js";
authRoutes.post("/signup", signup);
authRoutes.post("/login", login);
// Check if user is logged in
authRoutes.get("/check", checkLoginStatus);
authRoutes.post("/logout", destroyLoginStatus);



// authRoutes.post("/login", login);
// authRoutes.get("/logout", logout);
export default authRoutes;
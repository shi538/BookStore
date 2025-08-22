import User from "../models/userDetails.js";
import bcrypt from 'bcryptjs';
export const signup=async(req,res,next)=>{
    try{
        const{email,password,name}=req.body;
        console.log("Received signup request:", { email, name,password });
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }
        const hashedPassword=await bcrypt.hash(password,10)
        const user = new User({ email, password:hashedPassword, name });
        await user.save();
        res.status(201).json({ message: "User created successfully", userId: user._id });

    }catch(err){
  res.status(500).json({message:"Error creating user",error:err.message});
    }
}
export const login=async(req,res,next)=>{
    try{
        const{email,password}=req.body;
        const user=await User.findOne({email});
        if(!user){
            return res.status(404).json({message:"User not found"});
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({message:"Invalid credentials"});
        }
        req.session.userId = user._id; // Store user ID in session
        res.status(200).json({message:"Login successful", userId: user._id,});
    }catch(err){
        res.status(500).json({message:"Error logging in", error:err.message});
    }
}
export const checkLoginStatus = (req, res) => {
    if (req.session.userId) {
        return res.status(200).json({ loggedIn: true, userId: req.session.userId });
    } else {
        return res.json({ loggedIn: false, userId: null });
    }
};
 export const destroyLoginStatus = (req,res,next)=>{
   try{
      req.session.destroy((err) => {
    if (err) {
      console.error("Error destroying session:", err);
      return res.status(500).json({ message: "Logout failed" });
    }  
      res.clearCookie("connect.sid", {
      path: "/",          // match how the cookie was set
      httpOnly: true,
      sameSite: "lax",
      secure: false       // true if you’re on HTTPS
    });
    res.status(200).json({ message: "Logout successful" });
  })
}catch(err){
    console.error("Error during logout:", err);
    res.status(500).json({ message: "Logout failed", error: err.message });
  } 
 };
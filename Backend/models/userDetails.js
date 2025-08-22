
import mongoose from "mongoose";
const userDetailsschema=mongoose.Schema({
    name:{
        type:String,
      
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    }
})
const User=mongoose.model("User",userDetailsschema);
export default User;
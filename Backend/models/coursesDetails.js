 
 import mongoose from "mongoose";
 const coursesDetailsSchema = mongoose.Schema({
    id:String,
    name:String,
   title:String,
   price:Number,
   categaory:String,
   image:String,
 })
export const Book=mongoose.model("Book",coursesDetailsSchema);
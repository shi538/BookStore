
import {Book} from "../models/coursesDetails.js";
export const getCaurses=async(req,res,next)=>{
    try{
   const book=await Book.find()
   res.status(200).json(book);
    }catch (err){
 res.status(500).json(err);
    }
}
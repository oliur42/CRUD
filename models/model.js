import mongoose from "mongoose";
const schema=new mongoose.Schema({name:String,age:Number,price:Number,adress:String})
const newSchema=mongoose.model("newSchema",schema)
export default newSchema
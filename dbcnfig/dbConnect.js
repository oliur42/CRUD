import mongoose from "mongoose";
export const dbConnect=async()=>{
    try {
        const con=await mongoose.connect(process.env.MONGO_URL)
        console.log("Database is connect")
    } catch (error) {
        console.log(error)
    }
}
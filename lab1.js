import mongoose from "mongoose";

let mongooseAAA = null;

export const connectMongoDB = async () => {

    if (mongooseAAA) return mongooseAAA;

    try{
        mongooseAAA = await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected successfully");
    }
    catch(error){
        console.log("MongoDB connection error: ", error);
    }
}
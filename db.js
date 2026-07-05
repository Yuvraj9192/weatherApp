import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

export const connectDB = async () => {
    try {
        if (await mongoose.connect(process.env.MONGO_URL)){
            console.log("connected to DB");
        }
    } catch (error) {
        console.log("server not connected to DB");
    }
}


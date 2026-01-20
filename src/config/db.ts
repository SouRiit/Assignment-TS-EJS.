import mongoose from "mongoose";

export async function connectDB(uri:string) {
    try {
        await mongoose.connect(uri);
        console.log("MoongoDB connected");
    } catch (err) {
        console.error(err);        
    }

    
}



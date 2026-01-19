// import mongoose from "mongoose";

// export const connectDB = async () => {
//     try {
//         console.log("Mongo_uri:", process.env.MONGO_URI);
//         const conn = await mongoose.connect(process.env.MONGO_URI);
//         console.log(`MongoDB connected : ${conn.connection.host}`)
        
//     } catch (error) {
//         console.error("MongoDB connection failed:", error.message);
//         process.exit(1);
//     }
// }

import mongoose from "mongoose";

// This variable persists across multiple requests in the same Vercel "warm" instance
let isConnected = false; 

export const connectDB = async () => {
    mongoose.set('strictQuery', true);

    if (isConnected) {
        console.log("=> Using existing database connection");
        return;
    }

    try {
        console.log("=> Connecting to MongoDB...");
        const db = await mongoose.connect(process.env.MONGO_URI, {
            // These options help handle unstable serverless connections
            serverSelectionTimeoutMS: 5000, 
            socketTimeoutMS: 45000,
        });

        isConnected = db.connections[0].readyState;
        console.log(`MongoDB Connected: ${db.connection.host}`);
    } catch (error) {
        console.error("Critical: MongoDB connection failed:", error.message);
        // Do NOT process.exit(1) here; let the error bubble up so Vercel logs it
        throw error; 
    }
};
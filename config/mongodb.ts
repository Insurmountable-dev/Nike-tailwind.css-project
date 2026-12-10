import mongoose from "mongoose";

// 1. Get MongoDB connection URI
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
    throw new Error("MongoDB URI doesn't exist");
}

// 2. Define the global cache type
declare global {
    let mongoose: {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
    } | undefined;
}

// 3. Initialize the cache
let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = {
        conn: null,
        promise: null,
    };
}

// 4. Connect to MongoDB
async function connectDB(): Promise<typeof mongoose> {

    // Reuse an existing connection
    if (cached!.conn) {
        return cached!.conn;
    }

    // Create a connection promise if one doesn't exist
    if (!cached!.promise) {
        const options = {
            bufferCommands: false,
        };

        cached!.promise = mongoose.connect(MONGO_URI, options);
    }

    try {
        cached!.conn = await cached!.promise;

        console.log("MongoDB connected successfully!");

        return cached!.conn;

    } catch (error) {
        // Allow another connection attempt after failure
        cached!.promise = null;

        console.error("Error connecting to MongoDB:", error);

        throw error;
    }
}

export default connectDB;

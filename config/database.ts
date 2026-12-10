import { MongoClient, type Db } from "mongodb";

const uri:string | undefined = process.env.MONGO_URI;

if (!uri) {
    throw new Error("MongoDB URI doesn't exist");
}

const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

// Caching The Client connection
const globalWithMongo = globalThis as typeof globalThis & {
    _mongoClientPromise?: Promise<MongoClient>;
};

if (process.env.NODE_ENV === "development") {

    if (!globalWithMongo._mongoClientPromise) {
        client = new MongoClient(uri, options);
        globalWithMongo._mongoClientPromise = client.connect();
    }

    clientPromise = globalWithMongo._mongoClientPromise;

} else {
    client = new MongoClient(uri, options);
    clientPromise = client.connect();
}

async function connectToMongoDB(): Promise<Db> {
    try {

        const connectedClient = await clientPromise;

        console.log("MongoDB connected successfully!");

        return connectedClient.db("nike_store");

    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        throw error;
    }
}

const database = await connectToMongoDB();

export default database;

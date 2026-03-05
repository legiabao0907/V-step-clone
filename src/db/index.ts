import mongoose, { Connection } from "mongoose";
import { DB_NAME } from "../utils/constants"; 


const connectDB = async (): Promise<void> => {
    try {
        const uri = process.env.MONGODB_URI;
        if (!uri) {
            throw new Error("MONGODB_URI is not defined in environment variables");
        }

        const connectionInstance = await mongoose.connect(`${uri}/${DB_NAME}`);

        console.log(`\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`);
    } catch (error: unknown) {
        if (error instanceof Error) {
            console.error("MONGODB connection FAILED ", error.message);
        } else {
            console.error("MONGODB connection FAILED ", error);
        }
        
        process.exit(1);
    }
};

export default connectDB;
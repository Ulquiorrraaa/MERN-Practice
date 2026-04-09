import mongoose from "mongoose";
import 'dotenv/config';

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Connected to Database");
    } catch (error) {
        console.error("Connection Failed", error)
    }
}

export default connectDb;
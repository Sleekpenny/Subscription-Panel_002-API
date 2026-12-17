import { NODE_ENV, MONGO_URI } from "../src/config/env.js";
import mongoose from 'mongoose'

if(!MONGO_URI) {
    throw new Error('Database can not be reached, URI is not defined')
}

const connectDB  = async() => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log(`connect to ${NODE_ENV} mode`)
    } catch (e) {
        console.error({message: `${e}`});
        process.exit(1);
    }
}

export default connectDB;
import express from "express";
import cookieParser from 'cookie-parser';
import authRoutes from "./routes/authRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import subscriptionRoutes from "./routes/subscriptionRoutes.js"
import  { PORT } from "./config/env.js"
import connectDB from "../database/mongoose.js"
import errorMiddleware from "./middleware/errorMiddleware.js";
import arcjetMiddleware from "./middleware/arcjetMiddleware.js"
import workflowRoutes from './routes/workflowRoutes.js'

const app = express();
app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use(cookieParser());
app.use(errorMiddleware);
app.use(arcjetMiddleware);

app.listen(PORT, async() =>{
    console.log(`Server is running at ${PORT}`) 
    await connectDB()
})

app.get('/', (req,res) =>{
    res.send('This is the second learning')
})
app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/subscription', subscriptionRoutes);
app.use('/workflow', workflowRoutes);
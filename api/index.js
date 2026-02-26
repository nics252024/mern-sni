import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import userroutes from './routes/userroutes.js';

dotenv.config();

mongoose.connect(process.env.Database).then(() => {
    console.log('Connected to MongoDB');
}   ).catch((error) => {
    console.error('Error connecting to MongoDB:', error);
});


const app = express();
app.use(express.json());
app.use(cors());

app.listen(4000, () => {
    console.log('Server is running on port 4000');
});

app.use("/api/auth", userroutes);
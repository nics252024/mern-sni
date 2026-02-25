import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

mongoose.connect(process.env.Database).then(() => {
    console.log('Connected to MongoDB');
}   ).catch((error) => {
    console.error('Error connecting to MongoDB:', error);
});


const app = express();

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});
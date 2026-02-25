import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true,
        unique: true
    },  
    email: {
        type: String,
        required: true, 
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['admin', 'cashier', 'user'],
        default: 'user' 
    }, 
    contactnumber: {
        type: String,
        required: true  
    },
},
    {timestamps: true}
);

 const UserAccount = mongoose.model('UserAccount', userSchema);

 export default UserAccount;
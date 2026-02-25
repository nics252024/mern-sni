import UserAccount from "../models/usermodel.js";
import bcrypt from 'bcryptjs';

export const registerUser = async (req, res) => {
 try{
    const{name, username, email, password, role, contactnumber} = req.body;

    const existingUser = await UserAccount.findOne({  $or:  [{email }, {username}] 
    });
    if(existingUser){
        return res.status(400).json({ message: 'User already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new UserAccount({
        name,
        username,
        email,
        password: hashedPassword,
        role,
        contactnumber
    });

    res.status(201).json({ message: 'User registered successfully' ,
    user:{  
        id:newUser._id,
        name: newUser.name,
        role: newUser.role
        }
    });

 }catch(error){
    res.status(500).json({ message: 'Server error' });
 }  
};



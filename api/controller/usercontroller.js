import UserAccount from "../models/usermodel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

/**
 * REGISTER CONTROLLER
 */
export const registerUser = async (req, res) => {
  try {
    const { name, username, email, password, role, contactnumber } = req.body;

    // 1️⃣ Check if user already exists
    const existingUser = await UserAccount.findOne({
      $or: [{ email }, { username }]
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email or Username already exists"
      });
    }

    // 2️⃣ Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3️⃣ Create new user
    const newUser = await UserAccount.create({
      name,
      username,
      email,
      password: hashedPassword,
      role,
      contactnumber
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        role: newUser.role
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/**
 * LOGIN CONTROLLER
 */
export const loginUser = async (req, res) => {
  try {
    const { emailOrUsername, password } = req.body;

    // Check if user exists by username or email
    const user = await UserAccount.findOne({
      $or: [{ username: emailOrUsername }, { email: emailOrUsername }]
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid username or password" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid username or password" });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
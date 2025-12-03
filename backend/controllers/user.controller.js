const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require("../models/user.model.js");
require('dotenv').config();


// ✅ Register
const SignUp = async (req, res) => {
  try {
    const {name, email, password, role } = req.body;
    if (!name|| !email || !role || !password) {
      return res.status(400).json({ message: "All fields are required", success: false });
    }

    const exist = await User.findOne({ email });
    if (exist) {
      return res.status(400).json({ message: "User already exists", success: false });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      role,
      password: hashedPassword,
    });

    

    res.status(201).json({
      message: "Successfully registered",
      success: true,
      user: {
        name: user.name,
        email: user.email,
        role : user.role
      },
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server issue", success: false });
  }
};


// ✅ Login
const UserLogin = async(req, res)=>{
  try {
    const { email, password } = req.body;
    if(!email || !password) return res.status(400).json({ message: "All fields are required", success: false });

    const validUser = await User.findOne({ email });
    if(!validUser)  return res.status(400).json({ message: "User not registered", success: false });
    

    const isMatch = await bcrypt.compare(password, validUser.password);
    if(!isMatch) return res.status(400).json({ message: "Invalid password", success: false });

    const token = jwt.sign({ id: validUser._id, role: validUser.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge:  24 * 60 * 60 * 1000,
    });
   
    res.status(200).json({
      message: "Successfully logged in",
      success: true,
      user: {
        name: validUser.name,
        email: validUser.email,
        role : validUser.role
      },
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};


// {Logout}
const UserLogout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });

    res.status(200).json({ message: "Successfully logged out", success: true });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};


// ✅ Auth Check
const isAuth = async (req, res) => {
  try {
    const { userId } = req.user;
    
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized", success: false });
    }

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found", success: false });
    }

    res.status(200).json({ success: true, user });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};



// routes/user.js


module.exports = {

  SignUp,
  UserLogin,
  UserLogout,
  isAuth,
};

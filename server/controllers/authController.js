const bcrypt = require("bcryptjs");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const registerUser = async (req,res) =>{
    const {name,email,password,role} = req.body;
    if (!name || !email || !password || !role) {
        return res.status(400).json({
            message:"please fill all feilds"
        });
    }
    const existingUser = await User.findOne({email});
    if(existingUser) {
        return res.status(400).json({
            message :"User already exist"
        });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(
        password,
        salt
    );
    const user = await User.create({
        name,
        email,
        password:hashedPassword,
        role
    });
    res.status(201).json({
        message:"User registered successfully",
        user
    });   
};

const loginUser = async (req,res) => {
    const { email,password } = req.body;
    if(!email || !password) {
        return res.status(400).json({
            message:"please fill the feilds"
        });
    }
    const user = await User.findOne({email});
    if(!user) {
        return res.status(400).json({
            message:"Invalid Credentials"
        });
    }
    const isMatch = await bcrypt.compare(
        password,
        user.password
    );
    if(!isMatch) {
        return res.status(400).json({
            message:"Invalid credentials"
        });
    }
    const token = jwt.sign(
        {   
            id:user._id,
            role:user.role
        },
        process.env.JWT_SECRET,
        {expiresIn:"7d"}
    );
    res.status(200).json({
        message:"Login successful",
        token,
        role:user.role
    });
};
module.exports = {
    registerUser,
    loginUser
};
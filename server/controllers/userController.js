import user from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const register = async(req,res)=>{
    const {username,email,password}=req.body;
    const hashed = await bcrypt.hash(password, 10);
    const newUser = new user({username,email,password:hashed});
    await newUser.save();
    res.json({message:"User registered successfully"});
}

const login =async(req,res)=>{
    const{email,password}=req.body;
    const User=await user.findOne({email});
    if(!User) return res.status(400).json({message:"User not found"});
    const isValid = await bcrypt.compare(password, User.password);
    if (!isValid) return res.status(401).json({ error: "Invalid password" });
    const token = jwt.sign({ id: User._id }, process.env.JWT_SECRET);
    res.json({ token, username: User.username });
}
export {register,login};
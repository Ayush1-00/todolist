import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
     userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
     title:{
        type:String,
        required:true
     },
     status:{
        type:String,
        default:"pending"
     },
     priority:{
        type:String,
        enum:["low","medium","high"],
        default:"medium"
     }
},{timestamps:true});

const todo = mongoose.model("todo",todoSchema);
export default todo;
import todo from "../models/ToDo.js";

const findAllTask =async(req,res)=>{
    const todos =await todo.find({userId:req.user.id});
    res.json(todos);
}

const addTask=async(req,res)=>{
    const {title,status,priority}=req.body;
    const task= new todo({userId: req.user.id,title,status,priority});
    await task.save();
    res.json(task);
}

const updateTask=async(req,res)=>{
    const Todo = await todo.findOneAndUpdate({_id:req.params.id,userId:req.user.id},req.body,{new:true})
    return res.json(Todo);
}
const deleteTask = async(req,res)=>{
    await todo.findOneAndDelete({_id:req.params.id,userId:req.user.id});
    res.json({message:"Task deleted successfully"});
}

export {findAllTask,addTask,updateTask,deleteTask};
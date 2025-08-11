import express from "express";
import { addTask, deleteTask, findAllTask, updateTask } from "../controllers/todoController.js";
import { authenticate } from "../middlewares/authMiddleware.js"

const router = express.Router();
router.use(authenticate);
router.get("/",findAllTask);
router.post("/",addTask);
router.put("/:id",updateTask);
router.delete("/:id",deleteTask);
export default router;
import express from "express";
import mongoose from "mongoose";
import userRoutes  from "./routes/userRoutes.js";
import todoRoutes from "./routes/todoRoutes.js";
import cors from "cors";
import dotenv from "dotenv"

dotenv.config();
const app=express();
app.use(cors());
app.use(express.json());

app.use("/api/auth",userRoutes);
app.use("/api/list",todoRoutes);

mongoose.connect(process.env.mongo, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("DB connection error", err));

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server started on port ${process.env.PORT || 3000}`);
});
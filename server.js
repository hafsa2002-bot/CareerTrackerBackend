// const express = require("express")
import express from "express"
import cors from "cors" 
import mongoose from "mongoose";
import dotenv from "dotenv"
import applicationRoutes from "./routes/ApplicationRoutes.js"
dotenv.config()


const app = express()
const port = 5000;

// connect to MongoDB
mongoose.connect(process.env.uri)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.log("MongoDB connection error:", err))

app.use(cors())
app.use(express.json())


app.use("/", applicationRoutes)

app.get('/', (req, res) => {
    res.send('Backend is working!');
});

app.listen(port, () => console.log(`http://localhost:${port}`))
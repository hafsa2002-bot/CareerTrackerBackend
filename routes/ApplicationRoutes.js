import express from 'express';
import Application from '../models/Application.js';

const router = express.Router();

// create a new application
router.post("/applications/addApp", async (req, res) => {
    try{
        const { 
            // user, 
            companyName, position, jobLink, period, dateApplied, notes } = req.body;
        const newApplication = new Application({
            // user,
            companyName,
            position,
            jobLink,
            period,
            dateApplied,
            notes
        });
        await newApplication.save();
        res.json({message: "Application created successfully", newApplication});
    }catch(error){
        console.log("Error:", error);
        res.status(500).json({error: "An error occurred while creating the application."});
    }
})

// get all applications
router.get("/applications/getApps", async (req, res) => {
    try{
        const applications = await Application.find()
        console.log("Applications: ", applications);
        res.send(applications)
    }catch(error){
        console.log("Error: ", error);
        res.status(500).json({error: "An error occurred while fetching applications."})
    }
})

export default router;
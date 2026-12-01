const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const fetchUserId = require("../middleware/FetchUserId");
const exercise = require("../Models/ExerciseModel");
const mongoose = require("mongoose");
const router = express.Router();


// router.use(cors());

router.post("/addExercise", fetchUserId, async (req, res) => {
    try {
        const addlog = await exercise.create({
            user:req.user.id,
            exerciseName:req.body.exerciseName,
            sets:req.body.sets,
            caloriesBurned:req.body.caloriesBurned
        });
        res.status(200).send({"Success":true, "exercise":addlog});
    } catch (error) {
        res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
    }
});

router.post("/getlogs", fetchUserId, async (req,res)=>{
    try {
        const getid = new mongoose.Types.ObjectId(req.user.id);
        const getlogs = await exercise.aggregate([
            { $match: { user : getid } }, // Match logs for specific user
            { $sort: { date: 1 } }, // Sort logs by date in ascending order
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } }, // Group logs by date
                    logs: {
                        $push: {
                            docId:"$_id",
                            exerciseName: "$exerciseName",
                            sets: "$sets",
                            caloriesBurned: "$caloriesBurned"
                        }
                    }
                }
            }
        ]);
        res.status(200).send({"Success":true, "userlogs": getlogs});
    } catch (error) {
        res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
    }
});
router.delete("/deletelog",fetchUserId, async (req, res) => {
    try {
        const logdel = await exercise.findByIdAndDelete(req.body.logid);
        if (!logdel) {
            return res.status(404).send({ error: "Log not found" });
        }
        res.status(200).send({ "Success": true, "Deleted Log": logdel });
    } catch (error) {
        res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
    }
})

module.exports = router;
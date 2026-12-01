const express = require("express");
const dotenv = require("dotenv");
const router = express.Router();
const NutritionTrack = require("../Models/Nutritrack");
const FetchUserId = require("../Middleware/FetchUserId");

router.post("/Update",FetchUserId, async (req, res)=>{
    try {
        const updateFields = {
            Protein:req.body.protein <= 0 ? 0 :req.body.protein ,
            Carbs:req.body.carbs <= 0 ? 0 : req.body.carbs,
            Fat:req.body.fat <= 0 ? 0 : req.body.fat,
            Calories:req.body.calories <= 0 ? 0 : req.body.calories,
        }
        const addNutrition = await NutritionTrack.findOneAndUpdate({user:req.user.id}, {$set:{...updateFields}});
        res.status(200).send({ "Success": true, "Nutrition": addNutrition });
        
    } catch (error) {
       return res.status(500).send({ "Error": true, "error message": error.message });

    }

});

router.post("/getNutrition",FetchUserId, async (req, res)=>{
    try {
        const getNutrition = await NutritionTrack.find({user:req.user.id});
        console.log(getNutrition);
        res.status(200).send({ "Success": true, "Nutrition": getNutrition });
        
    } catch (error) {
       return res.status(500).send({ "Error": true, "error message": error.message });

    }

});


module.exports = router;
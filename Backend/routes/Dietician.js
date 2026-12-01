const express = require("express");
const dotenv = require("dotenv");
const dietician = require("../Models/DieticianModel");
const AuthAdmin = require("../middleware/AuthAdmin");

router = express.Router();


router.post("/addDietician",AuthAdmin, async (req, res) => {
    try {
        const addDietician = await dietician.create({
            dieticianName: req.body.dieticianName,
            dieticianImage: req.body.dieticianImage,
            Specialization: req.body.Specialization,
            dieticianContact: req.body.dieticianContact
        });
        res.status(200).send({Success:true, "Dietican Added Successfully": addDietician });

    } catch (error) {
        res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
    }
});



router.post("/getDieticianDetails", async (req, res)=>{
    try {
        const getDietician = await dietician.find();
        res.status(200).send({ "Success": true, "Dietician": getDietician });
        
    } catch (error) {
       return res.status(500).send({ "Error": true, "error message": error.message });

    }

});

router.delete("/deleteDietician",AuthAdmin, async (req, res)=>{
    try {
        if(!req.body.id){
            return res.status(400).send({ "Error": true, "message": "Please Add Id to Delete" });
        }
        const deleteDietician = await dietician.findByIdAndDelete(req.body.id);
        res.status(200).send({ "Success": true, "Dietician": deleteDietician });
        
    } catch (error) {
       return res.status(500).send({ "Error": true, "error message": error.message });

    }

});


module.exports = router;
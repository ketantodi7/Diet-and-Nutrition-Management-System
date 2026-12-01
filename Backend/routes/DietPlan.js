const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const fetchUserId = require("../middleware/FetchUserId");
const AuthAdmin = require("../middleware/AuthAdmin");
const AdminDiet = require("../Models/DietplanModel");
const CustomDiet = require("../Models/CustomDietPlanModel");
const DietPlan = require("../Models/UserDietModel");
const router = express.Router();



router.post("/addDietPlan",AuthAdmin, async (req,res)=>{
    try {
        
        const addDietPlan = await AdminDiet.create({
            dietName:req.body.dietName,
            dietPurpose:req.body.dietPurpose,
            dietDesc:req.body.dietDesc,
            dietplan:req.body.dietplan,
        });
        res.status(200).send({
            "Success":true,
            "DietPlan":addDietPlan
        });
    } catch (error) {
        res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
    }
});

router.post("/customDietPlan", fetchUserId, async (req,res)=>{
    try {
        const checkplan = await DietPlan.findOne({userId:req.user.id});
        if(checkplan !== null){
            return res.status(200).send({"Success":true, "message": "DietPlan Already Present"});
        } 
        const addCustomDietPlan = await CustomDiet.create({
            user:req.user.id,
            customDietName:req.body.customDietName,
            customDietPurpose:req.body.customDietPurpose,
            customDietDesc:req.body.customDietDesc,
            customDietplan:req.body.customDietplan,
        });
        const adduserdietplan = DietPlan.create({
            userId:req.user.id,
            dietId:addCustomDietPlan._id
        });
        res.status(200).send({
            "Success":true,
            "DietPlan":addCustomDietPlan
        })
        
    } catch (error) {
        res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
    }
});


router.delete("/removeactiveDietPlan", fetchUserId, async (req,res)=>{
    try {
        const delDietPlan = await DietPlan.findOneAndDelete({userId:req.user.id});
        res.status(200).send({
            "Success":true,
            "DietPlan":delDietPlan
        });
        const customcheck = await CustomDiet.findOneAndDelete({user:req.user.id});
    } catch (error) {
        res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
    }
});


router.delete("/removeDietPlan", AuthAdmin, async (req,res)=>{
    try {
        const delAdminDietPlan = await AdminDiet.findOneAndDelete({_id:req.body.id});
        res.status(200).send({
            "Success":true,
            "RemovedDietPlan":delAdminDietPlan
        });
    } catch (error) {
        res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
    }
});


router.post("/addActiveDietPlan", fetchUserId, async (req,res)=>{
    try {
        const checkplan = await DietPlan.findOne({userId:req.user.id});
        if(checkplan !== null){
            return res.status(200).send({"Success":true, "DietPlan": []});
        } 
        const addDietplan = DietPlan.create({
            userId:req.user.id,
            dietId:req.body.dietPlanid
        });
        res.status(200).send({
            "Success":true,
            "DietPlan":addDietplan
        });
    } catch (error) {
        res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
    }
});

router.post("/fetchDietPlan", fetchUserId, async(req,res)=>{
    try {
        const getdietplan =await  DietPlan.find({userId:req.user.id});
        if(getdietplan.length === 0){
            return res.status(200).send({"Success":true, "DietPlan":getdietplan});
        }
        const customplan = await CustomDiet.find({user:req.user.id});
        if(customplan.length !== 0){
            return res.status(200).send({
                "Success":true,
                "DietPlan":customplan
            });
        }
        const plan = await AdminDiet.find({_id:getdietplan[0].dietId});
        res.status(200).send({
            "Success":true,
            "DietPlan":plan
        });
    } catch (error) {
        res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
    }
});


router.post("/fetchAdminPlan", async(req,res)=>{
    try {
        const getPlan = await AdminDiet.find();
        res.status(200).send({"Success":true, "DietPlan":getPlan});
    } catch (error) {
        res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
    }
});



module.exports = router;
const express = require("express");
const dotenv = require("dotenv");
const router = express.Router();
const community = require("../Models/CommunityModel");
const AuthAdmin = require("../Middleware/AuthAdmin");

router.post("/CreateService",AuthAdmin, async (req, res)=>{
    try {
        
        const createCommunity = await community.create({
            serviceName:req.body.serviceName,
            serviceDescription:req.body.serviceDescription,
            serviceDate:req.body.serviceDate,
            serviceTime:req.body.serviceTime,
            Note:req.body.Note,
            serviceDestLink:req.body.serviceDestLink
        });
        res.status(200).send({ "Success": true, "Community": createCommunity });
        
    } catch (error) {
       return res.status(500).send({ "Error": true, "error message": error.message });

    }

});

router.post("/getCommunityDetails", async (req, res)=>{
    try {
        const getCommunity = await community.find();
        res.status(200).send({ "Success": true, "Community": getCommunity });
        
    } catch (error) {
       return res.status(500).send({ "Error": true, "error message": error.message });

    }

});

router.delete("/deleteCommunity",AuthAdmin, async (req, res)=>{
    try {
        if(!req.body.id){
            return res.status(400).send({ "Error": true, "message": "Please Add Id to Delete" });
        }
        const deleteCommunity = await community.findByIdAndDelete(req.body.id);
        res.status(200).send({ "Success": true, "Community": deleteCommunity });
        
    } catch (error) {
       return res.status(500).send({ "Error": true, "error message": error.message });

    }

});

module.exports = router;
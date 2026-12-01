const express = require("express");
const dotenv = require("dotenv");
const admin = require("../models/AdminModel");
const router = express.Router();
const bcrypt = require("bcrypt");
var jwt = require('jsonwebtoken');
const authAdmin = require("../middleware/AuthAdmin");

const adminsecretkey = process.env.ADMIN_SECRET_KEY;

router.post("/addadmin", async (req, res) => {
    try {
        let makeAdmin = await admin.findOne({ email: req.body.email });
        // encrypting password
        const salt = await bcrypt.genSalt(10);
        const securepass = await bcrypt.hash(req.body.password, salt);
        makeAdmin = await admin.create({
            adminname: req.body.name,
            email: req.body.email,
            adminPassword: securepass
        });

        res.status(200).send({ "Success": "Admin Created", newAdmin: admin });

    }
    catch (error) {
        res.send("error");
        console.log(error.message);
    }
});

router.post("/adminlogin", async (req, res) => {
    try {
        let getadmin = await admin.findOne({ email: req.body.email });
        if (!getadmin) {
            return res.status(400).send({ "Error": "Admin Not Found" });
        };
        const passCompare = await bcrypt.compare(req.body.password, getadmin.adminPassword);

        if (!passCompare) {
            return res.status(400).json({ error: "Invalid Login Credentials for Admin" });
        }

        const AdminId = {
            admin: {
                id: getadmin.id
            }
        }
        var token = await jwt.sign(AdminId, adminsecretkey); // Generating jwt token
        return res.status(200).json({ "Success": true, "message":"Login Successfully", "Token": token });

    } catch (error) {
        res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
    }
});

router.post("/checkAdmin" , authAdmin , (req,res)=>{
    try{
        res.status(200).send({"Success":true, "message":"Admin Authentication Sucessful"});
    }catch(error){
        res.status(500).send({ "error": true, "message": error.message });
    }
})

module.exports = router;
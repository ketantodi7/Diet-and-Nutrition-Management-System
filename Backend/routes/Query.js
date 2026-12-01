const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const AuthAdmin = require("../middleware/AuthAdmin");
const query = require("../Models/QueryModel");
const router = express.Router();


// router.use(cors());

router.post("/addQuery", async (req, res) => {
    try {
        const addQuery = await query.create({
            queryName: req.body.queryName,
            queryDescription: req.body.queryDescription,
            querySubject: req.body.querySubject,
            queryContact: req.body.queryContact,
            queryEmail: req.body.queryEmail,
        });
        res.status(200).send({Success:true, "Query Send": addQuery });

    } catch (error) {
        res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
    }
});


router.post("/getQueries",AuthAdmin, async (req, res) => {
    try {
        const allQuery = await query.find();
        if (allQuery.length === 0) {
            return res.status(200).send({ "Success": true, "Queries": allQuery });
        }
        res.status(200).send({ "Success": true, "Queries": allQuery });

    } catch (error) {
        return res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
    }
});



router.delete("/deleteQuery",AuthAdmin, async (req, res) => {
    try {
        const Query = await query.findByIdAndDelete(req.body.id);
        if (!Query) {
            return res.status(404).send({ error: "Query not found" });
        }
        res.status(200).send({ "Success": true, "Deleted Query": Query });
    } catch (error) {
        res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
    }
})

module.exports = router;
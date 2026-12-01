const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const fetchUserId = require("../middleware/FetchUserId");
const AuthAdmin = require("../middleware/AuthAdmin");
const Recipe = require("../Models/RecipeModel");
const router = express.Router();


// router.use(cors());

router.post("/addRecipe", AuthAdmin, async (req, res) => {
    try {
        console.log(req.body);
        const addrecipe = await Recipe.create({
            recipeName: req.body.recipeName,
            Image: req.body.Image,
            nutritionalValue: req.body.nutritionalValue,
            dairy: req.body.dairy,
            vegan: req.body.vegan,
            vegetarian: req.body.vegetarian,
            egg: req.body.egg,
            Ingredients: req.body.Ingredients,
            Instructions: req.body.Instructions,
            nonVegetarian: req.body.nonVegetarian,
        });
        res.status(200).send({Success:true, "Recipe Added Successfully": addrecipe });

    } catch (error) {
        res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
    }
});


router.post("/getallrecipes", async (req, res) => {
    try {
        const recipe = await Recipe.find();
        if (recipe.length === 0) {
            return res.status(200).send({ "Success": true, "Recipe": recipe });
        }
        res.status(200).send({ "Success": true, "Recipe": recipe });

    } catch (error) {
        return res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
    }
});



router.delete("/deleterecipe",AuthAdmin, async (req, res) => {
    try {
        const recipedel = await Recipe.findByIdAndDelete(req.body.id);
        if (!recipedel) {
            return res.status(404).send({ error: "Recipe not found" });
        }
        res.status(200).send({ "Success": true, "Deleted Recipe": recipedel });
    } catch (error) {
        res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
    }
})

module.exports = router;
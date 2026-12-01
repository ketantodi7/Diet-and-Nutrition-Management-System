const mongoose = require("mongoose");
const { Schema } = mongoose;

const RecipeSchema = new Schema({
    recipeName: {
        required:true,
        type:String
    },
    Image: {
        required:false,
        type:String
    },
    nutritionalValue: {
        required:true,
        type:Number
    },
    dairy:{
        type: Boolean,
        required:true,
        default:false
    },
    vegan:{
        type: Boolean,
        required:true,
        default:false
    },
    vegetarian:{
        type: Boolean,
        required:true,
        default:false
    },
    egg:{
        type: Boolean,
        required:true,
        default:false
    },
    Ingredients:{
        type: String,
        required:true,
    },
    Instructions:{
        type:String,
        required:true,
    },
    nonVegetarian:{
        type:Boolean,
        default:false
    }
});


const recipe = mongoose.model("recipe", RecipeSchema);
recipe.createIndexes();
module.exports = recipe;
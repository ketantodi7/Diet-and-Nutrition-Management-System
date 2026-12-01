const mongoose = require("mongoose");
const { Schema } = mongoose;

const NutritionSchema = new Schema({
    user:{
        required:true,
        type: mongoose.Schema.Types.ObjectId,
    },
    Protein: {
        required:true,
        type:Number
    },
    Carbs: {
        required:true,
        type:Number,
    },
    Fat: {
        required:true,
        type:Number
    },
    Calories:{
        type: Number,
        required:true,
    }
});


const nutritionTrack = mongoose.model("NutrtionTrack", NutritionSchema);
nutritionTrack.createIndexes();
module.exports = nutritionTrack;
const mongoose = require("mongoose");
const { Schema } = mongoose;

const CustomDietSchema = new Schema({
    user:{
        required:true,
        type: mongoose.Schema.Types.ObjectId,
    },
    customDietName: {
        required:true,
        type:String
    },
    customDietPurpose: {
        required:true,
        type:String,
    },
    customDietDesc: {
        required:true,
        type:String
    },
    customDietplan:{
        type: Array,
        required:true,
    }
});


const customDietPlan = mongoose.model("customDietPlan", CustomDietSchema);
customDietPlan.createIndexes();
module.exports = customDietPlan;
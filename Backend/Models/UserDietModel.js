const mongoose = require("mongoose");
const { Schema } = mongoose;

const userDietPlanSchema = new Schema({
    userId: {
        required:true,
        type:mongoose.Schema.Types.ObjectId,
    },
    dietId: {
        required:true,
        type:mongoose.Schema.Types.ObjectId,
    }
});


const userDietPlan = mongoose.model("userDiet", userDietPlanSchema);
userDietPlan.createIndexes();
module.exports = userDietPlan;
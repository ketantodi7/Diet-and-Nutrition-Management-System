const mongoose = require("mongoose");
const { Schema } = mongoose;

const DietSchema = new Schema({
    dietName: {
        required:true,
        type:String
    },
    dietPurpose: {
        required:true,
        type:String,
    },
    dietDesc: {
        required:true,
        type:String
    },
    dietplan:{
        type: Array,
        required:true,
    }
});


const dietplan = mongoose.model("dietplan", DietSchema);
dietplan.createIndexes();
module.exports = dietplan;
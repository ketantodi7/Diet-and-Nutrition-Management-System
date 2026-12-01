const mongoose = require("mongoose");
const { Schema } = mongoose;

const DieticianModel = new Schema({
    dieticianName: {
        required:true,
        type:String
    },
    dieticianImage:{
        type:String,
        reuired:false
    },
    Specialization: {
        required:true,
        type:String
    },
    dieticianContact: {
        required:true,
        type:String
    },
    date:{
        type:Date,
        default:Date.now
    }
});


const dietician = mongoose.model("dietician", DieticianModel);
dietician.createIndexes();
module.exports = dietician;
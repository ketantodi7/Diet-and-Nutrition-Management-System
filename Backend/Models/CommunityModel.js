const mongoose = require("mongoose");
const { Schema } = mongoose;

const CommunitySchema = new Schema({
    serviceName: {
        required:true,
        type:String
    },
    serviceDescription: {
        required:false,
        type:String
    },
    serviceDate: {
        required:true,
        type:Date
    },
    serviceTime:{
        type: String,
        required:true,
    },
    Note:{
        type: String,
        required:true,
        default:""
    },
    serviceDestLink:{
        type: String,
        required:true,
        default:""
    }
});

const community = mongoose.model("community", CommunitySchema);
community.createIndexes();
module.exports = community;
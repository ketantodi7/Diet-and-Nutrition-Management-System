const mongoose = require("mongoose");
const { Schema } = mongoose;

const QueryModel = new Schema({
    queryName: {
        required:true,
        type:String
    },
    querySubject: {
        required:false,
        type:String
    },
    queryContact: {
        required:true,
        type:Date
    },
    queryEmail:{
        type: String,
        required:true,
    },
    queryDesciption: {
        required:false,
        type:String
    },
    date:{
        type:Date,
        default:Date.now
    }
});


const query = mongoose.model("query", QueryModel);
query.createIndexes();
module.exports = query;
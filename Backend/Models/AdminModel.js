const mongoose = require("mongoose");
const { Schema } = mongoose;

const AdminSchema = new Schema({
    adminname: {
        type: String,
        required: true
    },
    adminPassword: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
});

const admin = mongoose.model("admin", AdminSchema);
admin.createIndexes();
module.exports = admin;
const mongoose = require('mongoose');
const dotenv = require("dotenv");
dotenv.config();

const connectMongo = async ()=>{
    await mongoose.connect(process.env.MONGODB,{
    }).then(()=>{
        console.log("MONGODB CONNECTED");
    })
}

module.exports = connectMongo;
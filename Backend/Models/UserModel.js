const mongoose = require("mongoose");
const nutritionTrack = require("./Nutritrack");
const { Schema } = mongoose;

const UserSchema = new Schema({
    name: {
        required:true,
        type:String
    },
    email: {
        required:true,
        unique:true,
        type:String
    },
    password:{
        type: String,
        required:true,
    },
    Age:{
        type: Number,
        required:true,
    },
    Gender:{
        type: String,
        required:true,
    },
    Weight:{
        type: Number,
        required:true,
    },
    Height:{
        type: String,
        required:true,
    },
    date:{
        type:Date,
        default:Date.now
    },
});

UserSchema.set('toJSON', {
    transform: function (doc, ret) {
      // Remove sensitive fields
      delete ret._id;
      delete ret.password;
    }
  });

  UserSchema.post('save', async function (doc) {
    try {
        // Create a nutrition track for the newly created user
        await nutritionTrack.create({
            user: doc._id,
            Protein:0,
            Carbs:0,
            Fat:0,
            Calories:0,

        });
    } catch (error) {
        console.error("Error creating nutrition track:", error);
    }
});


const user = mongoose.model("user", UserSchema);
user.createIndexes();
module.exports = user;
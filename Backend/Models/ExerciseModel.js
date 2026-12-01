const mongoose = require("mongoose");
const { Schema } = mongoose;

const ExcerciseSchema = new Schema({
    user: {
        required:true,
        type:mongoose.Schema.Types.ObjectId,
    },
    date: {
        required:true,
        type:Date,
        default:Date.now
    },
    exerciseName: {
        required:true,
        type:String
    },
    sets:{
        type: Number,
        required:true,
    },
    caloriesBurned:{
        type: Number,
        required:true,
    }
});

// ExcerciseSchema.pre('save', function(next) {
//     // Set the date to the current local time of the specified country
//     this.date = 
//     next();
// });

const exercise = mongoose.model("exercise", ExcerciseSchema);
exercise.createIndexes();
module.exports = exercise;
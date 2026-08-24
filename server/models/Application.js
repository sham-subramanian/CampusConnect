const mongoose = require("mongoose");
const User = require("./User");

const applicationSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    job:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"job",
        required:true
    }
},{timestamps:true}
);

module.exports = mongoose.model(
    "Application",
    applicationSchema
);
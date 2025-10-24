const mongoose=require("mongoose");
const snakeSchema=mongoose.Schema({
    highestScore:{type:Number,default:0},
    lastPlayed:{type:Date,default:Date.now()}
})

const snakeModel=mongoose.model("snakes",snakeSchema);
module.exports=snakeModel;
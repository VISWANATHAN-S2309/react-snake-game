const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");

mongoose.connect("mongodb://localhost:27017/Snakes");
const snakes=require("./snakes");

const app=express();
app.use(express.json());
app.use(cors());

app.get("/highscore",async(req,res)=>{
    try{
      const respo=await snakes.findOne();
      res.json(respo||{highestScore:0});
    }
    catch(err){
        res.status(500).json(err);
    }
});
app.get("/game",async(req,res)=>{
    try{
        const respo=await snakes.find();
        res.json(respo);
    }
    catch(err){
        res.status(500).json(err);
    }
})

app.post("/updatescore",async(req,res)=>{
    const {score}=req.body;
    let record=await snakes.findOne();
    
    if(record){
        let maxi=Math.max(record.highestScore,score);
        record.highestScore=maxi;
        await record.save();
        res.json({highestScore:record.highestScore});


    }
    else{
        const newrecord=new snakes({highestScore:score});
        await newrecord.save();
        res.status(200).json({message:"score updated",highestScore:score});
    }
});





const port=5500;

app.listen(port,()=>{
    console.log("App is running at port 5500");
})
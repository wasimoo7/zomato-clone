const mongoose = require("mongoose")

function connectDB(){

 mongoose.connect("mongodb://localhost:27017/zomato")
 .then(()=>{
  console.log("mongoDb connected")
 })
 .catch((error)=>{
  console.log("error during db connection") 
 })


}

module.exports = connectDB;
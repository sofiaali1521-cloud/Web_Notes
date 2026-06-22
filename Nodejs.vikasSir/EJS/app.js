const express=require("express");
const app = express();

app.set("view engine","ejs");

let sofiya={
    name:"sofiya",
    roll:82
};
let color = "red";
let flag  = 5;

app.get("/",(req,res)=>{
    res.send("home page...")
    res.render("user",{dipesh});
})


app.listen(3000,()=>{
    console.log("server is running at 3000")
})
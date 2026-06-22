const express=require("express");
const app=express();
const port=3000;
const fs=require("fs");
const data = require("/data");


app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));


app.get("/",(req,res)=>{
    res.send("home page....")
})

app.post("/register",(req,res)=>{
    console.log(req.body);
    console.log(req.ip);
    let log = req.body;
    fs.appendFileSync("data.json",JSON.stringify(log)+ "\n","utf-8");
    res.send("user registration completed..")
})


app.listen(port,()=>{
    console.log(`server is running at port no ${port}`);
})
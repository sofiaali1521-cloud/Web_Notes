const express = require("express");
const app = express();
const port = 3000;
const fs = require("fs");


app.use(express.json());// for parsing application / json
app.use(express.urlencoded({extended: true})); // for parsing application


app.get("/",(req,res)=>{
    res.send("home page.....")
})

app.post("/register",(req,res)=>{
    console.log(req.body);
    fs.appendFileSync("data.json",JSON.stringify(req.body),"utf-8");
    res.send("user registertion completed.....")
})



app.listen(port,()=>{
    console.log(`server is running at port no ${port}`);
})
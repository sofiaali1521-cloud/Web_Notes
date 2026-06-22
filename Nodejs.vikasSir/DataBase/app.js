app.get("/",(req,res)=>{
    console.log(req.params);
    res.json({
  "name":"harshita",
  "college":"mirai"
    })
})

app.get("/result/:year/:roll",(req,res)=>{
    console.log(req.params);

    res.send("fail hai bhai...")
})

app.get("/search",(req,res)=>{
    console.log(req.query);
    res.send("data found in db");
})

app.listen(3000,()=>{
    console.log("server is running at 3000")
})
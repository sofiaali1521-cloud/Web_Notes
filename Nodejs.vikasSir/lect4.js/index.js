let express = require("express")
let port = 3000
console.log(typeof(express));
let app = express();
console.log(app);
console.log(typeof(app));




app.get(("/"),(req,res)=>{
    console.log("a user is on home page....");
    res.send("data send succesfully!")
})


app.listen(3000,()=>{
    console.log(`app is runnig on ${port}`);
});
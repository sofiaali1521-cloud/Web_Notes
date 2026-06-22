// console.log("hi there");  
// let featueX = require("./Auth.js")

// console.log(featueX);
// featueX.Auth()


//common js vs module js

console.log("hi there");  
let {login,Auth} = require("./Auth.js");
Auth();

let sofiyaMacOS = require("os");
console.log(sofiyaMacOS.cpus());


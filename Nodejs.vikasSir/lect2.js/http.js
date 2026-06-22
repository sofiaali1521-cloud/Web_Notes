let http = require("http");
console.log(http);

let server = http.createServer((req, res) =>{
    console.log("server is running....")

    res.end("facebook page sent");

});

server.listen(3000);
//cloud fair tunnel

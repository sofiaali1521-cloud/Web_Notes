const express = require("express");
const fs = require("fs");

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static("public"));

app.get("/data", (req, res) => {

    fs.readFile("data.json", "utf-8", (err, data) => {

        if (err) {
            return res.status(500).json({
                message: "Error reading file"
            });
        }

        res.json(JSON.parse(data));
    });

});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
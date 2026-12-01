const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("Olá do Node.js!");
});

app.listen(3000, () => {
    console.log("Servidor em http://localhost:3000")
});
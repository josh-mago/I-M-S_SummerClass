require("dotenv").config();

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const { add, subtract } = require("./helpers/math.js");
const { result } = require("./helpers/loggers/result.js");

const port = 3000;

const connectionString = process.env.CONNECT_STRING;


mongoose
    .connect(connectionString)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.log(err));

console.log(subtract(100, 22));
console.log(result());

app.get("/", (req, res) => {
    res.send("This is your Main Page");
});

app.get("/about", (req, res) => {
    res.send("This is your About Page");
});

app.get("/contact", (req, res) => {
    res.send("This is your Contact Page");
});

app.get("/home", (req, res) => {
    res.send("This is your Home Page");
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
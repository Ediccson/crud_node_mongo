const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const userRoute = require("./routes/user")

//settings
const app = express();
const port=process.env.PORT || 3000;

//Middlewares
app.use(express.json());
app.use("/api", userRoute);

//routes
app.get("/", (req, res)=> {
    res.send("Welcome to my API")
});

//mongodb connection
const mongoURI = process.env.MONGODB_URI;

mongoose
.connect(mongoURI)
.then(() => console.log("Connected to MongoDB Atlas"))
.catch((error)=> console.log(error));

//server listening
app.listen(port, () => console.log("Server listening to", port));
require("dotenv").config();

const express = require("express")
const app = express();
const port = 8080;

const connectDB = require("./config/db");

connectDB();

app.listen(port, () => {
  console.log(`Server running at ${port}`);
  
});

app.use("/",(req, res )=>{
    res.send("hello swapnil welcome to notex app man ")
})

const Log = require("./middleware/logger")
const express = require("express");
const cors = require("cors");

const app = express()

app.use(cors())
app.use(express.json())


app.get("/", (req,res)=>{
    res.send("Backend Running");
})



app.listen(5000 , ()=>{
    const Log = require("./middleware/logger")
Log("backend","info","service","server started successfully")
})
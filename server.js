const express = require("express")
const mongoose = require("mongoose")
const dotenv = require("dotenv").config()

const app =express()

app.use(express.urlencoded({extended:false}))
app.get("/",(req, res)=>{
    res.send("<h2>WELCOME TO THE HOME PAGE<h2>")
})


app.post("/api/tasks", async (req, res) => {
    res.send(req.body)
    console("Task Created")
})
const PORT =process.env.PORT || 5000

mongoose.connect(process.env.MONGO_URI)
        .then(()=>{
            app.listen(5000, ()=>{
            console.log("server Running on port 5000")
            })   
        })
        .catch((err)=>{
            console.log(err);
            
        })


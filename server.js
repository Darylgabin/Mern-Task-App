const express = require("express")
const app =express()
app.get("/",(req, res)=>{
    res.send("<h2>WELCOME TO THE HOME PAGE<h2>")
})

const PORT =process.env.PORT || 5000

app.listen(5000, ()=>{
    console.log("server Running on port 5000")
})
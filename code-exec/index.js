import express from  "express" ; 
import dotenv from "dotenv"; 
import axios from  "axios"; 
import {rateLimit } from 'express-rate-limit'
dotenv.config(); 

const app = express(); 
const port = 5000; 

const limiter = rateLimit({
    windowMs: 15*60*1000,
    limit: 2,
    message: "limit reached- retry again after 15 mins",
    statusCode: 429

})
app.use(limiter); 
// make the post request to the api 
// using jdoodle for now -mvp 
app.get("/",(req,res) => {
    res.send("this is the home page"); 
})

app.use(express.json())
const clientId = process.env.ClientId; 
const clientSecret = process.env.ClientSecret; 

app.post("/execute", async (req,res) => {
    const {language, code} = req.body; 
    const version = {
        "python3" : "3", 
        "nodejs" : "4", 
        "cpp17" : "0"
    }
    try{
        const response  = await axios.post("https://api.jdoodle.com/v1/execute", {
        clientId, 
        clientSecret, 
        script:code, 
        language: language,
        versionIndex: version[language],  
        compileOnly: false 

    })
    res.send({
        "output": response.data.output, 
        "statusCode" : response.data.code
    })
    }catch(e){
        console.log(e.message); 
    }
})

app.listen(port, () => {
    console.log(`server is running on http://localhost:5000`); ; 
})
require("dotenv").config()
const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI).then(function(){
    console.log("Connected to db")
}).catch(function(err){
    console.log("Failed..", err.message)
})

const credential = mongoose.model("credential", {},"bulkmail")



"use strict";
const nodemailer = require("nodemailer");



app.post("/sendemail", function(req, res){

    var msg = req.body.msg
    var emailList = req.body.emailList

    credential.find().
then(function(data){
   const transporter = nodemailer.createTransport({
    service:"gmail",
  auth: {
    // TODO: replace `user` and `pass` values from <https://forwardemail.net>
    user: data[0].toJSON().user,
    pass: data[0].toJSON().pass,
  },
  tls: {
    rejectUnauthorized: false,
  },
   })

   new Promise(async function(resolve,reject){
         try{
        for(var i =0; i<emailList.length; i++){
        await transporter.sendMail(
    {
        from:"hariharasudhanx10@gmail.com",
        to:emailList[i],
        subject:"A message from Bulk Mail app",
        text:msg
    }
)
for(var i =0; i<emailList.length; i++){
        await transporter.sendMail(
    {
        from:"hariharasudhanx10@gmail.com",
        to:emailList[i],
        subject:"A message from Bulk Mail app",
        text:msg
    }
)
        console.log("Email sent to:" + emailList[i])
    }
    }

    resolve("Success")
    }

    catch(eroor){
        reject("Failed")
    }
}).then(function(){
    res.send(true)
}).catch(function(){
    res.send(false)
})
    }).catch(function(error){
    console.log(error)
})
})

 

   

if (require.main === module) {
  app.listen(5000, function () {
    console.log("server started...");
  });
}

module.exports = app;
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const nodemailer = require("nodemailer");

const app = express();
app.use(cors());
app.use(express.json());

const credential =
  mongoose.models.credential || mongoose.model("credential", {}, "bulkmail");

app.get("/", function (req, res) {
  res.send("BulkMail backend is running");
});

app.post("/sendemail", async function (req, res) {
  const { msg, emailList } = req.body;

  try {
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 5000,
      });
    }

    const data = await credential.find();
    if (!data.length) {
      console.error("No credentials found in bulkmail collection");
      return res.send(false);
    }

    const { user, pass } = data[0].toJSON();

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

    const validEmails = (emailList || []).filter(Boolean);

    await Promise.all(
      validEmails.map(function (email) {
        return transporter.sendMail({
          from: user,
          to: email,
          subject: "A message from Bulk Mail app",
          text: msg,
        });
      })
    );

    console.log("All emails sent successfully");
    return res.send(true);
  } catch (error) {
    console.error("Sendemail error:", error.message);
    return res.send(false);
  }
});

if (require.main === module) {
  app.listen(5000, function () {
    console.log("server started...");
  });
}

module.exports = app;
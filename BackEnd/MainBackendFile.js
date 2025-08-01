const express = require("express");
const ConnectDb = require("./LinkDatabase")
const UserSchema = require("./UserSchema")
const Validation = require("./Validation")
const cors = require("cors")
const bcrypt = require("bcrypt")
const JWT = require("jsonwebtoken")
const cookieparser = require("cookie-parser")


const CustomerData = express();
CustomerData.use(express.json());


const CorsOption = {
    origin: "http://localhost:5173",   
    credentials: true,
}

CustomerData.use(cors(CorsOption))

CustomerData.post("/user", async (req, res) => {
    try {
        Validation(req)
        const { FirstName, LastName, PhoneNumber, EmailId } = req.body;
        const HimalayanDevCustData = new UserSchema({ FirstName, LastName, PhoneNumber, EmailId });
        await HimalayanDevCustData.save();
        console.log("User Registered")
        res.send("POST request received")

    }
    catch (err) {
        res.send("Not send Successfully")
    }
})

ConnectDb().then(() => {
    CustomerData.listen(7777, () => {
        console.log("Server Connected")
    })
})
const mongoose = require("mongoose")
const validator = require("validator")


const UserModel = mongoose.Schema({
    FirstName: {
        type: String,
        required: true,
        trim:true
    },
    LastName:{
        type: String,
        required: true,
        trim:true
    },
    PhoneNumber:{
        type: Number,
        required:true,
        trim:true
    },
    EmailId:{
        type: String,
        required: true,
        trim:true,
        unique:true,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error("Email is not valid")
            }
        }
    }
})

const UserSchema = mongoose.model("HimalayanDevSchema",UserModel)
module.exports = UserSchema;
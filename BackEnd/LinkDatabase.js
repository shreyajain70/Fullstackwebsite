const mongoose = require('mongoose')
const ConnectDB = async()=>{
    await mongoose.connect("mongodb+srv://shreya:jain@cluster0.5vpv4hb.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
    console.log("Mongoose Connected")
}
module.exports = ConnectDB;
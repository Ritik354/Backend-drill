const mongoose = require('mongoose');

const connection = mongoose.connect('mongodb://localhost:27017/backend-drill').then(()=>{
    console.log("Connected to DB");
})

module.exports = connection;
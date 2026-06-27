require('dotenv').config({ path: '../.env' });
const mongoose = require("mongoose");
//const server = '127.0.0.1:27017'; 

mongoose.connect(process.env.MONGO_URL, {

}).then(()=> {
    console.log(`Connection Successful`);
}).catch(()=> {
    console.log(`Connection Failed `);
})

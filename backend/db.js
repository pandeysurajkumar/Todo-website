//skima

/*
Todo{
    title:string;
    description:string,
    completed:boolean
}

*/

require('dotenv').config();
const mongoose = require('mongoose');

const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
    console.error("Error: MONGODB_URI is not defined in environment variables");
    process.exit(1);
}

mongoose.connect(mongoUri)

const todoSchema = new mongoose.Schema({
    title:String,
    description:String,
    completed: Boolean
})

const todo = mongoose.model('todos',todoSchema);


module.exports={
    todo
}
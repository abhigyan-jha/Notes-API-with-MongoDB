const mongoose=require('mongoose')

async function connectDB() {
    await mongoose.connect('mongodb+srv://abhigyanjha2007_db_user:Abhi2017@backend-tutorial.hdqzagw.mongodb.net/halley')
    console.log("Connected to DB")
}

module.exports=connectDB
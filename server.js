const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config({
    path: './.env',
    quiet: true
});

const app = require("./app");
const PORT = process.env.PORT || 3000;

async function connectDB() {
    try {
        let DB = process.env.DATABASE_LOCAL;
        DB = DB.replace('<PASSWORD>', process.env.MONGO_PASSWORD);
        DB = DB.replace('<USERNAME>', process.env.MONGO_USER);


        await mongoose.connect(DB)
        console.log("DB connection successful...!")
    }
    catch (err) {
        console.log("Error in connecting to the db")
    }
}

connectDB();

app.listen(PORT, () => {
    console.log(`Your server has started at ${PORT}...`);
});

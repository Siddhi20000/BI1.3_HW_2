const mongoose= require("mongoose")
require("dotenv").config();

const mongoUri= process.env.MONGODB;

// const initializeDatabase= async()=> {
//     await mongoose.connect(mongoUri).then(()=>{
//     console.log("Connected to database");
// })
// .catch((error)=>console.log("Error connecting to database", error));

// }

const initializeDatabase = async () => { 
    try { 
        console.log(mongoUri);
        const connection = await mongoose.connect(mongoUri, {
            useNewUrlParser: true, useUnifiedTopology: true,
        });
    if (connection) { console.log("connected succesfully"); } } 

    catch (error) { console.log("connection failed", error); } };

module.exports= {initializeDatabase};



// created VS code Project Successfully.
// ✅ created db.connect.js file in db folder
// ✅ installed mongoose library required in the file as expected.
// ✅ created mongoUri to get connection string which establish connection between our project and database
// ✅ connected mongoose with mongoUri using asyncronous function as we are unaware of the time of data loading
// ✅ created movies.json file and uploaded all raw data required
// ✅ created and install .env file successfully 
// ✅ this .env file is successfully connected to "db.connect.js" file by "require("dotenv").config();"
// ✅ succefully exports the async function created for connection of database to import them in various file needed to establish connection

// ✅ successfully connected database to index.js file by const{initializeDatabase} = require("./db/db.connect");
// ✅ To access data from "movies.json" file we use method "fs" and import by using "const fs = require("fs");" method
// ✅ imported the mongoose schema file which is required for that data by "const Movie= require("./models/movie.models");"
// ✅ imported the data from "movies.json" by using "readFileSync" method and get parsed data in "moviesData"
// ✅ succesfully populated data to our database using seedData() function by creating a new instance for each object of moviesData array.
// ✅ succesfully added movies data to database




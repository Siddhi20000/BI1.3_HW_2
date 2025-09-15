const express= require("express");
const app= express();

const {initializeDatabase}= require("./db/db.connect");
///const Hotel= require("./models/hotels.models");
const Hotel= require("./models/hotels.models");

app.use(express.json());
const cors= require("cors");

const corsOptions={
    origin: "*",
    credentials: true,
}

app.use(cors(corsOptions)); // Allow all origins (simple fix) 

initializeDatabase();

async function createHotel(newHotel){
    try{
        const hotel= new Hotel(newHotel);
        const savedHotelData= await hotel.save();
        return savedHotelData;
    }
    catch(error){
        throw error;
    }
}

app.post("/hotels", async(req,res)=>{
    try{
        const savedHotel= await createHotel(req.body);
        res.status(201).json({message: "Hotel added successfully", hotel: savedHotel});
    }
    catch(error){
        console.error(error);
        res.status(500).json({error: "Failed to add hotel"});
    }
});

// ------------------------------------------ADDING THIS FUNCTION FOR BI1.2_HW2 SPECIFICALLY-----------------------------------------

async function readAllHotels(){
    try{
        const allHotels= await Hotel.find();
        return allHotels;
    }
    catch(error){
        throw error;
    }
}

app.get("/hotels", async(req,res)=>{
    try{
        const hotels= await readAllHotels();
        if(hotels.length!=0){
            res.json(hotels);
        }
        else{
            res.status(404).json({error: "hotels not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "failed to fetch hotels data"})
    }
});

// ------------------------------------------ADDING THIS FUNCTION FOR BI1.3_HW2 SPECIFICALLY-----------------------------------------

async function deleteHotelDataFromDatabase(hotelId){
    try{
        const dataToBeDeleted= await Hotel.findByIdAndDelete(hotelId);
        return dataToBeDeleted;
    }
    catch(error){
        throw error;
    }
}

app.delete("/hotels/:hotelId", async(req,res)=>{
    try{
        const hotelDataToBeDeleted= await deleteHotelDataFromDatabase(req.params.hotelId);
        if(hotelDataToBeDeleted){
            res.status(200).json({message: "Hotel data deletedd successfully"});
        }
    }
    catch(error){
        res.status(500).json({error: "failed to delete hostel data"});
    }
})



const PORT=3000
app.listen(PORT, ()=>{
    console.log(`Server is runing on ${PORT}`);
});

// BE4.2_HW2 - completed.
// PRD:

// POST req /hotels
// takes the hotel data and res send 201 with "hotel added successfully"
// show error if hotel data dont get added


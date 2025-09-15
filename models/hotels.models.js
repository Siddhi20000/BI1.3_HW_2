// ------------------------------------------BACKEND MODELS CREATED FOR BI1.2_HW2 SPECIFICALLY-----------------------------------------
const mongoose= require("mongoose");

const hotelSchema= new mongoose.Schema({
    name:{
        type: String,
        required: true,
    },
    category:[{
        type: String,
        enum: ["Budget", "Mid-Range", "Luxury", "Boutique", "Resort" ],
    }],
    location:{
        type: String,
        required: true,
    },
    rating:{
        type: Number,
        min: 0,
        max: 5,
        default: 0,
    },
    website:{
        type: String,
    },
    phoneNumber:{
        type: String,
        required: true,
    },
    checkInTime:{
        type: String,
        required: true,
    },
    checkOutTime:{
        type: String,
        required: true,
    },
    amenities:[{
        type: String,
    }],
    priceRange:[{
        type: String,
        enum: ["$$ (11-30)", "$$$ (31-60)", "$$$$ (61+)"],
    }],
    reservationsNeeded:{
        type: Boolean,
        default: false,
    },
    isParkingAvailable:{
        type: Boolean,
        default: false,
    },
    isWifiAvailabel:{
        type: Boolean,
        default: false,
    },
    isPoolAvailabel:{
        type: Boolean,
        default: false,
    },
    isSpaAvailabel:{
        type: Boolean,
        default: false,
    },
    isRestaurantAvailabel:{
        type: Boolean,
        default: false,
    },
    photos:[{
        type: String,
    }],
},
{
    timestamps: true,
},
);

const Hotels= mongoose.model("Hotels", hotelSchema);

module.exports= Hotels;





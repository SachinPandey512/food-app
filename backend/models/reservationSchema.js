import mongoose from "mongoose";
import validator from "validator";

const reservationSchema = new mongoose.Schema({
    firstName:{
        type: String,
        required:true,
        miniLength:[3,"First name must contain at least 3 characters"],
         maxLength:[30,"First name cannot exceed 30 characters"],

    },

    lastName:{
        type: String,
        required:true,
        miniLength:[3,"Last name must contain at least 3 characters"],
         maxLength:[30,"Last name cannot exceed 30 characters"],
    },

    email:{
        type:String,
        required:true,
        validate:[validator.isEmail,"Please provide a valid email"]
    },

    phone:{
        type:String,
        required:true,
        miniLength:[10,"Phone number must contain at least 10 characters"],
        maxLength:[15,"Phone number cannot exceed 15 characters"],
        validate:[validator.isMobilePhone,"Please provide a valid phone number"]
    },

    time:{
        type:String,
        required:true,

    },
    date:{
        type:Date,
        required:true,
    }
    
});

export const Reservation = mongoose.model("Reservation", reservationSchema);

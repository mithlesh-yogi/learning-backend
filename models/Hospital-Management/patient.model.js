import mongoose from "mongoose"

const patientschema = new mongoose.Schema(
    {
        name:{
            type:String,
            required:true
        },
        diagnosedwith:{
            type:String,
            required:true
        },
        address:{
            type:String,
            rquired:true
        },
        Gender:{
            type:String,
            enum:['m','f','o'],
            required:true
        },
        age:{
            type:Number,
            required:true
        },
        bloodGroup:{
            type:String,
            required:true
        },
        addmitedIn:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Hospital"   
        }
    },{timestamps:true})


export const Patient = mongoose.model("Patient",patientschema)
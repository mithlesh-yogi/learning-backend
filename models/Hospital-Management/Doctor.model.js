import mongoose from "mongoose"
const workingtime = new mongoose.Schema({
    workingHospital:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Hospital'
    },
    workingHoiurs:{
        type: String,
        required:true
    }
})
const doctorschema = new mongoose.Schema(
    {
        name:{
            type:String,
            required:true
        },
        salary:{
            type:String,
            required:true
        },
        qualification:{
            type:String,
            required:true
        },
        experience:{
            type:Number,
            dafault:0
        },
        workingIn:[workingtime]
    },{timestamps:true})


export const Doctor = mongoose.model("Doctor",doctorschema)
import mongoose from "mongoose"

const medicalrecordschema = new mongoose.Schema({},{timestamps:true})


export const Medicalrecord = mongoose.model("Medicalrecord",medicalrecordschema)
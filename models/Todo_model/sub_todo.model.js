import mongoose from 'mongoose';

const subtodoschema = new mongoose.schema(
    {
        content:{
            type:String,
            required:true
        },
        complete:{
            type:Boolean,
            default:false
        },
        createdBy:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }
    }, { timestamps: true });

export const Subtodo = mongoose.model('Subtodo', subtodoschema);

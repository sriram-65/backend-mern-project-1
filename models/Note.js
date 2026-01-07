import mongoose from "mongoose";

const Notes = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    content:{
        type:String,
        required:true
    },

} , {timestamps:true})

const NoteModel = mongoose.model("Notes" , Notes)
export default NoteModel

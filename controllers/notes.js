import mongoose from "mongoose";
import NoteModel from "../models/Note.js";

export async function GetNotes(req , res){
    try{
        let notes = await NoteModel.find()
        res.status(200).json({"Success":true , "notes":notes})
    }catch(e){
        res.status(500).json({"Success":false , 'msg':"Internal Server Error" , "err":e})
    }
}

export async function GetOneNote(req,res){
    try{
        const {id} = req.params;
        let note = await NoteModel.findOne({_id:id})
        res.status(200).json({"Success":true , 'note':note})
    }
    catch(e){
        res.status(500).json({"Success":false , 'msg':"Internal Server Error"})

    }
}

export async function AddNotes(req , res){
    try {
        let payload = req.body;

        if(!payload.title || !payload.content){
             return res.status(400).json({"Success":false , 'msg':"data not Provided"})
        }

        await NoteModel.create({
            title:payload.title,
            content:payload.content
        })
        return res.status(201).json({"Success":true , 'msg':"Created Succesfully"})
    } catch (error) {
        return res.status(500).json({"Success":false , 'msg':"Internal Server Error"})
    }
}

export async function UpdateNote(req,res){
    try {
        let {id} = req.params;
        let payload = req.body;

       
        if(!mongoose.isValidObjectId(id)){
            return res.status(400).json({"Success":false , "msg":"Not Valid Id"})
        }
        if(!payload.title || !payload.content){
             return res.status(400).json({"Success":false , 'msg':"data not Provided"})
        }

        let response = await NoteModel.findByIdAndUpdate(
           id ,  
          {
            title: payload.title,
            content: payload.content
          },
          { new: true }
      )
        return res.status(201).json({"Success":true , 'msg':"Document Updated" , 'note':response})


    } catch (error) {
        console.log(error)

    }

}

export async function DeleteNote(req, res){
    try {
        let {id} = req.params;

        if(!mongoose.isValidObjectId(id)){
            return res.status(400).json({"Success":false , "msg":"Not Valid Id"})
        }

        await NoteModel.deleteOne({_id:id})
        return res.status(200).json({"Success":true , 'msg':"Deleted Sucessfully"})

    } catch (error) {
        console.log(error)
        return res.status(500).json({"Success":false , 'msg':"Internal Server Error"})
        
    }
}


import mongoose from "mongoose"

export const DbConnect = async ()=>{
    try{
      await mongoose.connect(process.env.MONGODB_URL)
      console.log("Connected Succesfully")
    }
    catch(e){
        console.log(e)
    }
}
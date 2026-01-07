import express from 'express'
import NotesRouter from './routes/router.js'
import { DbConnect } from './config/db.js'
import dotenv from 'dotenv'
import cors from 'cors'

const app = express()

app.use(express.json())
app.use(cors())
dotenv.config()

app.use('/api/notes' , NotesRouter)


app.get("/" , (req,res)=>{
    res.status(200).json({"Server_Status":"Active"})
})
 
app.listen(3000 , ()=>{
    DbConnect()
    console.log("SERVER RUNNING ON PORT OF 3000")
})
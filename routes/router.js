import express from 'express'
import { AddNotes, DeleteNote, GetNotes, GetOneNote, UpdateNote } from '../controllers/notes.js'

const NotesRouter = express.Router()

NotesRouter.get("/" , GetNotes)
NotesRouter.get("/:id" , GetOneNote)
NotesRouter.post("/" , AddNotes )
NotesRouter.put("/:id" , UpdateNote)
NotesRouter.delete("/:id" , DeleteNote)

export default NotesRouter
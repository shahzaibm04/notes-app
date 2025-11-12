import express from "express";
import {
  createNotes,
  deleteNotes,
  getAllNotes,
  updateNotes,
  getNoteById,
} from "../controllers/notesController.js";

const router = express.Router();

router.get("/", getAllNotes);
router.get("/:id", getNoteById); //for getting the note by their ID
router.post("/", createNotes);
router.put("/:id", updateNotes); //for updating the note by their ID
router.delete("/:id", deleteNotes);

export default router;

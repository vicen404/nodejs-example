const express = require("express");
const router = express.Router();

// Controller
const {
  checkNoteId,
  renderNoteForm,
  createNewNote,
  renderNotes,
  renderEditForm,
  updateNote,
  deleteNote
} = require("../controllers/notes.controller");

// Helpers
const { isAuthenticated } = require("../helpers/auth");

// New Note
router.get("/notes/add", isAuthenticated, renderNoteForm);

router.post("/notes/new-note", isAuthenticated, createNewNote);

// Get All Notes
router.get("/notes", isAuthenticated, renderNotes);

// Edit Notes
router.get("/notes/edit/:id", isAuthenticated, checkNoteId, renderEditForm);

router.put("/notes/edit-note/:id", isAuthenticated, checkNoteId, updateNote);

// Delete Notes
router.delete("/notes/delete/:id", isAuthenticated, checkNoteId, deleteNote);

module.exports = router;

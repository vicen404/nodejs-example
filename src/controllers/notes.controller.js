const notesCtrl = {};

const { isValidObjectId } = require("mongoose");

// Models
const Note = require("../models/Note");

// Helpers
const text = require("../helpers/text");

const validate = ({ title, description }) => {
  const errors = [];
  if (!title) {
    errors.push({ text: "Please Write a Title." });
  }
  if (!description) {
    errors.push({ text: "Please Write a Description" });
  }
  return errors;
};

const readNote = (body = {}) => ({
  title: text(body.title),
  description: text(body.description)
});

// Every query on a single note must include its owner
const ownNote = req => ({ _id: req.params.id, user: req.user.id });

const notAuthorized = (req, res) => {
  req.flash("error_msg", "Not Authorized");
  res.redirect("/notes");
};

notesCtrl.checkNoteId = (req, res, next) =>
  isValidObjectId(req.params.id) ? next() : notAuthorized(req, res);

notesCtrl.renderNoteForm = (req, res) => {
  res.render("notes/new-note");
};

notesCtrl.createNewNote = async (req, res) => {
  const data = readNote(req.body);
  const errors = validate(data);
  if (errors.length > 0) {
    return res.render("notes/new-note", { errors, ...data });
  }
  await Note.create({ ...data, user: req.user.id });
  req.flash("success_msg", "Note Added Successfully");
  res.redirect("/notes");
};

notesCtrl.renderNotes = async (req, res) => {
  const notes = await Note.find({ user: req.user.id }).sort({ createdAt: "desc" }).lean();
  res.render("notes/all-notes", { notes });
};

notesCtrl.renderEditForm = async (req, res) => {
  const note = await Note.findOne(ownNote(req)).lean();
  if (!note) {
    return notAuthorized(req, res);
  }
  res.render("notes/edit-note", { note });
};

notesCtrl.updateNote = async (req, res) => {
  const data = readNote(req.body);
  const errors = validate(data);
  if (errors.length > 0) {
    return res.render("notes/edit-note", { errors, note: { _id: req.params.id, ...data } });
  }
  const note = await Note.findOneAndUpdate(ownNote(req), data);
  if (!note) {
    return notAuthorized(req, res);
  }
  req.flash("success_msg", "Note Updated Successfully");
  res.redirect("/notes");
};

notesCtrl.deleteNote = async (req, res) => {
  const note = await Note.findOneAndDelete(ownNote(req));
  if (!note) {
    return notAuthorized(req, res);
  }
  req.flash("success_msg", "Note Deleted Successfully");
  res.redirect("/notes");
};

module.exports = notesCtrl;

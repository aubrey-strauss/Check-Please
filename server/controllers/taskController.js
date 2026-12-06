// Recycled from checklistController.js: require the models at the top
const Task = require("../models/Task");
const Checklist = require("../models/Checklist"); // New: also need the parent model to check it exists

// New: find the parent checklist and make sure the logged-in user owns it
const getOwnedChecklist = async (req, res) => {
  const checklist = await Checklist.findById(req.params.checklistId);
  if (!checklist) {
    res.status(404).json({ message: "Checklist not found" });
    return null;
  }
  if (String(checklist.owner) !== req.user._id) {
    res.status(403).json({ message: "Not authorized" });
    return null;
  }
  return checklist;
};

// POST /api/checklists/:checklistId/tasks
// Recycled from createChecklist: async/try/catch, req.body destructuring, 201 on create
// New: checks I own the parent checklist first, and takes the checklist id from the URL
const createTask = async (req, res) => {
  try {
    // New: stop here with 404 or 403 unless I own this checklist
    const checklist = await getOwnedChecklist(req, res);
    if (!checklist) return;
    const { title, description, status, station } = req.body;
    const task = await Task.create({
      title,
      description,
      status,
      station,
      checklist: req.params.checklistId,
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// GET /api/checklists/:checklistId/tasks
// Recycled from getChecklists: find and send back the array
// New: the { checklist: ... } filter returns only this checklist's tasks
const getTasks = async (req, res) => {
  try {
    // New: stop here with 404 or 403 unless I own this checklist
    const checklist = await getOwnedChecklist(req, res);
    if (!checklist) return;
    const tasks = await Task.find({ checklist: req.params.checklistId });
    res.json(tasks);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT /api/checklists/:checklistId/tasks/:taskId
// Recycled from updateChecklist: req.body fields, { new: true, runValidators: true }, 404 check
// New: findOneAndUpdate with a two-part filter, so the task must belong to this checklist
const updateTask = async (req, res) => {
  try {
    // New: stop here with 404 or 403 unless I own this checklist
    const checklist = await getOwnedChecklist(req, res);
    if (!checklist) return;
    const { title, description, status, station } = req.body;
    const task = await Task.findOneAndUpdate(
      { _id: req.params.taskId, checklist: req.params.checklistId },
      { title, description, status, station },
      { new: true, runValidators: true },
    );
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE /api/checklists/:checklistId/tasks/:taskId
// Recycled from deleteChecklist: 404 check and success message
// New: findOneAndDelete with the same two-part filter as updateTask
const deleteTask = async (req, res) => {
  try {
    // New: stop here with 404 or 403 unless I own this checklist
    const checklist = await getOwnedChecklist(req, res);
    if (!checklist) return;
    const task = await Task.findOneAndDelete({
      _id: req.params.taskId,
      checklist: req.params.checklistId,
    });
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Recycled from checklistController.js: export all functions in one object
module.exports = { createTask, getTasks, updateTask, deleteTask };

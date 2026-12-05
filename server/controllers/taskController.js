const Task = require("../models/Task");
const Checklist = require("../models/Checklist");

// POST /api/checklists/:checklistId/tasks
const createTask = async (req, res) => {
  try {
    const checklist = await Checklist.findById(req.params.checklistId);
    if (!checklist) {
      return res.status(404).json({ message: "Checklist not found" });
    }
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
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ checklist: req.params.checklistId });
    res.json(tasks);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = { createTask, getTasks };

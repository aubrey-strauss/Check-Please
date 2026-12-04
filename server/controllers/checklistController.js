const Checklist = require("../models/Checklist");

// POST /api/checklists
const createChecklist = async (req, res) => {
  try {
    const { name, description, shiftType, area, date } = req.body;
    const newChecklist = await Checklist.create({
      name,
      description,
      shiftType,
      area,
      date,
    });
    res.status(201).json(newChecklist);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
// GET /api/checklists
const getChecklists = async (req, res) => {
  try {
    const checklists = await Checklist.find();
    res.json(checklists);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createChecklist, getChecklists };

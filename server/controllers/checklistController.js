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

module.exports = { createChecklist };

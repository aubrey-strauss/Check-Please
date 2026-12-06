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
      owner: req.user._id, // New: the logged-in user from authMiddleware
      //
    });
    res.status(201).json(newChecklist);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
// GET /api/checklists
const getChecklists = async (req, res) => {
  try {
    const checklists = await Checklist.find({ owner: req.user._id }); // New: filter by owner
    res.json(checklists);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// GET /api/checklists/:id
const getChecklistById = async (req, res) => {
  try {
    const checklist = await Checklist.findById(req.params.id);
    if (!checklist) {
      return res.status(404).json({ message: "Checklist not found" });
    }
    // New: only the owner may see it
    if (String(checklist.owner) !== req.user._id) {
      return res.status(403).json({ message: "Not authorized" });
    }
    res.json(checklist);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
// PUT /api/checklists/:id
const updateChecklist = async (req, res) => {
  try {
    // New: find it and check the owner before updating
    const checklist = await Checklist.findById(req.params.id);
    if (!checklist) {
      return res.status(404).json({ message: "Checklist not found" });
    }
    if (String(checklist.owner) !== req.user._id) {
      return res.status(403).json({ message: "Not authorized" });
    }
    const { name, description, shiftType, area, date } = req.body;
    const updated = await Checklist.findByIdAndUpdate(
      req.params.id,
      { name, description, shiftType, area, date },
      { new: true, runValidators: true },
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
// DELETE /api/checklists/:id
const deleteChecklist = async (req, res) => {
  try {
    // New: find it and check the owner before deleting
    const checklist = await Checklist.findById(req.params.id);
    if (!checklist) {
      return res.status(404).json({ message: "Checklist not found" });
    }
    if (String(checklist.owner) !== req.user._id) {
      return res.status(403).json({ message: "Not authorized" });
    }
    await Checklist.findByIdAndDelete(req.params.id);
    res.json({ message: "Checklist deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = {
  createChecklist,
  getChecklists,
  getChecklistById,
  updateChecklist,
  deleteChecklist,
};

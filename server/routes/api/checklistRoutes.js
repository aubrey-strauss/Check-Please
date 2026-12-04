const router = require("express").Router();
const { createChecklist } = require("../../controllers/checklistController");

// POST /api/checklists
router.post("/", createChecklist);

module.exports = router;

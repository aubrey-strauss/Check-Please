const router = require("express").Router();
const {
  createChecklist,
  getChecklists,
} = require("../../controllers/checklistController");

// POST /api/checklists
router.post("/", createChecklist);

//GET /api/checklists
router.get("/", getChecklists);

module.exports = router;

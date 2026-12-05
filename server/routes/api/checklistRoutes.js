const router = require("express").Router();
// Recycled from TaskMaster: every route below needs a valid token
const { authMiddleware } = require("../../middleware/auth");
router.use(authMiddleware);

const {
  createChecklist,
  getChecklists,
  getChecklistById,
  updateChecklist,
  deleteChecklist,
} = require("../../controllers/checklistController");

// POST /api/checklists
router.post("/", createChecklist);

// GET /api/checklists
router.get("/", getChecklists);

// GET /api/checklists/:id
router.get("/:id", getChecklistById);

// PUT /api/checklists/:id
router.put("/:id", updateChecklist);

// DELETE /api/checklists/:id
router.delete("/:id", deleteChecklist);

module.exports = router;

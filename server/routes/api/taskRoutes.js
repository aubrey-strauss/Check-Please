// Recycled from checklistRoutes.js: Router, import controllers, one line per route
// New: { mergeParams: true } lets this router read :checklistId from the parent path
const router = require("express").Router({ mergeParams: true });
// Recycled from TaskMaster: every route below needs a valid token
const { authMiddleware } = require("../../middleware/auth");
router.use(authMiddleware);
const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require("../../controllers/taskController");

// /api/checklists/:checklistId/tasks
router.post("/", createTask);
router.get("/", getTasks);

// /api/checklists/:checklistId/tasks/:taskId
// Recycled from checklistRoutes.js: put and delete on "/:id", renamed to :taskId
router.put("/:taskId", updateTask);
router.delete("/:taskId", deleteTask);

module.exports = router;

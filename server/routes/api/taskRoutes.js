const router = require("express").Router({ mergeParams: true });
const { createTask, getTasks } = require("../../controllers/taskController");

// /api/checklists/:checklistId/tasks
router.post("/", createTask);
router.get("/", getTasks);

module.exports = router;

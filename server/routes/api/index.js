const router = require("express").Router();
// New: nested route, tasks live under a checklist id in the URL
router.use("/checklists/:checklistId/tasks", require("./taskRoutes")); //NEW
router.use("/checklists", require("./checklistRoutes"));
router.use("/users", require("./userRoutes"));

module.exports = router;

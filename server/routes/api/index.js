const router = require("express").Router();

router.use("/checklists/:checklistId/tasks", require("./taskRoutes")); //NEW
router.use("/checklists", require("./checklistRoutes"));

module.exports = router;

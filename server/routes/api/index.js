const router = require("express").Router();

module.exports = router;

router.use("/checklists", require("./checklistRoutes"));

module.exports = router;

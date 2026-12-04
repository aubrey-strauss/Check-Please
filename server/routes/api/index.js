const router = require("express").Router();

router.use("/checklists", require("./checklistRoutes"));

module.exports = router;

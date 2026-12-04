// recycled from TaskMaster routes/index.js
// sends every /api/ route to the api folder; anything else gets a 404 error
const router = require("express").Router();
const apiRoutes = require("./api");

router.use("/api", apiRoutes);

router.use((req, res) => {
  res.status(404).send("<h1>404 Error!</h1>");
});
// NEW
const router = require("express").Router();

module.exports = router;

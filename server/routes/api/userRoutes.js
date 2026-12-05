// Recycled from checklistRoutes.js: Router, import controllers, one line per route
const router = require("express").Router();
const { registerUser, loginUser } = require("../../controllers/userController");

// /api/users
router.post("/register", registerUser);
router.post("/login", loginUser);

module.exports = router;

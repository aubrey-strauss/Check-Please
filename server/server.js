// recycled from TaskMaster server.js file
require("dotenv").config();
const express = require("express");
const routes = require("./routes"); // NEW
const db = require("./config/connection"); // NEW
const cors = require("cors"); // New: lets the React app call this API

const app = express();
const PORT = process.env.PORT || 3001;

// read JSON and form data sent in requests
// New: only allow requests from my React app
app.use(cors({ origin: process.env.CLIENT_ORIGIN }));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// NEW: a test route to make sure our server is working
app.get("/api/test", (req, res) => {
  res.json({ message: "Check, Please! API is running" });
});

app.use(routes); // NEW: must come after the test route and before listen

db.once("open", () => {
  // run this one time, when the connection opens
  app.listen(PORT, () => console.log(`Now listening on localhost:${PORT}`));
});

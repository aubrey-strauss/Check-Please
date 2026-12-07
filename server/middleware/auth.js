// Recycled from TaskMaster utils/auth.js: JWT helpers
const jwt = require("jsonwebtoken");

const secret = process.env.JWT_SECRET;
const expiration = "7d";

// Recycled from TaskMaster: make a token holding the user's basic info
function signToken({ username, email, _id }) {
  const payload = { username, email, _id };
  return jwt.sign({ data: payload }, secret, { expiresIn: expiration });
}
// Recycled from TaskMaster: check the token before protected routes run
// New: only reads the Authorization header (req.body can be undefined in Express 5)
function authMiddleware(req, res, next) {
  let token = req.headers.authorization;

  if (token) {
    token = token.split(" ").pop().trim();
  }

  if (!token) {
    return res
      .status(401)
      .json({ message: "You must be logged in to do that." });
  }
  try {
    const { data } = jwt.verify(token, secret, { maxAge: expiration });
    req.user = data;
  } catch {
    return res.status(401).json({ message: "Invalid token." });
  }

  next(); // checks passed, go on to the route
}

module.exports = { signToken, authMiddleware };

// Recycled from TaskMaster userController: register
const User = require("../models/User");
const { signToken } = require("../middleware/auth");

// POST /api/users/register
const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const user = await User.create({ username, email, password });
    const token = signToken(user);
    res.status(201).json({ token, user: { _id: user._id, username, email } });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
// Recycled from TaskMaster userController: login
// POST /api/users/login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    const correctPw = user && (await user.isCorrectPassword(password));
    if (!correctPw) {
      return res.status(400).json({ message: "Incorrect email or password" });
    }
    const token = signToken(user);
    res.json({
      token,
      user: { _id: user._id, username: user.username, email },
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = { registerUser, loginUser };

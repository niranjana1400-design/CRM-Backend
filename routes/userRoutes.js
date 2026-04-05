const express = require("express");

const {
  register,
  login,
  getuser,
} = require("../controllers/userController");

// JWT middleware
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// PUBLIC ROUTES (no token needed)
router.post("/register", register);
router.post("/login", login);

// PROTECTED ROUTE (token required)
router.get("/", protect, getuser);

module.exports = router;
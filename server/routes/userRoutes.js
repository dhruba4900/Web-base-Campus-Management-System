const express = require("express");
const User = require("../models/User");

const router = express.Router();

// Add Student
router.post("/student", async (req, res) => {
  const user = await User.create({
    name: req.body.name,
    type: "STUDENT",
    role: "STUDENT",
  });
  res.json(user);
});

// Add Teacher
router.post("/teacher", async (req, res) => {
  const user = await User.create({
    name: req.body.name,
    type: "TEACHER",
    role: "TEACHER",
  });
  res.json(user);
});

// Get all users
router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

module.exports = router;

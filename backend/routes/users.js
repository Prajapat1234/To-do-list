const express = require("express");
const router = express.Router();
const User = require("../models/User");

// GET all users
router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// ADD user
router.post("/", async (req, res) => {
  const { name, day, date, time } = req.body;

  const user = new User({
    name,
    day,
    date,
    time,
  });

  await user.save();

  res.json(user);
});

// UPDATE user
router.put("/:id", async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, {
    name: req.body.name,
  });
  res.json({ message: "Updated" });
});

// DELETE user
router.delete("/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  day: String,
  date: String,
  time: String
});

module.exports = mongoose.model("User", userSchema);
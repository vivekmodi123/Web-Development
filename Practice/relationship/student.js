const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  class: Number,
  roll_no: Number,
});

module.exports = mongoose.model("Student", studentSchema);

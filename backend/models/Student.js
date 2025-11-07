// models/Student.js

const mongoose = require("mongoose");

// Define the structure (schema) of a student record
const studentSchema = new mongoose.Schema({
  name: String,
  rollNumber: String,
  class: String,
  marks: Number,
  createdAt: { type: Date, default: Date.now },
});

// Create and export model
module.exports = mongoose.model("Student", studentSchema);

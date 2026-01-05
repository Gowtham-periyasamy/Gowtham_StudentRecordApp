const express = require("express");
const Student = require("../models/Student");

const router = express.Router();

// POST /api/students → Add student
router.post("/", async (req, res) => {
  const { studentName, grade, subject } = req.body;
  const student = new Student({ studentName, grade, subject });
  await student.save();
  res.json(student);
});

// GET /api/students → Get all students
router.get("/", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// PUT /api/students/:id → Update student
router.put("/:id", async (req, res) => {
  const updated = await Student.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE /api/students/:id → Delete student
router.delete("/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Student deleted" });
});

module.exports = router;

const express = require("express");

const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

const router = express.Router();

// Retrieve all students
router.get("/", getAllStudents);

// Retrieve one student
router.get("/:id", getStudentById);

// Register a student
router.post("/", createStudent);

// Update a student
router.put("/:id", updateStudent);

// Delete a student
router.delete("/:id", deleteStudent);

module.exports = router;

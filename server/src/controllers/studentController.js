
const Student = require("../models/studentModel");

// Validate student information
const validateStudent = (student) => {
  const requiredFields = [
    "student_id",
    "full_name",
    "email",
    "phone",
    "gender",
    "date_of_birth",
    "course",
    "address",
  ];

  // Check required fields
  for (const field of requiredFields) {
    if (
      student[field] === undefined ||
      student[field] === null ||
      String(student[field]).trim() === ""
    ) {
      return `${field.replaceAll("_", " ")} is required`;
    }
  }

  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(student.email.trim())) {
    return "Please enter a valid email address";
  }

  // Validate gender
  if (!["Male", "Female", "Other"].includes(student.gender)) {
    return "Please select a valid gender";
  }

  // Validate phone number
  if (!/^\+?[0-9\s()-]{7,20}$/.test(student.phone.trim())) {
    return "Please enter a valid phone number";
  }

  // Validate date of birth
  const dateOfBirth = String(student.date_of_birth).trim();

  // Check YYYY-MM-DD format
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)) {
    return "Please enter a valid date of birth in YYYY-MM-DD format";
  }

  // Parse date components without timezone conversion
  const [year, month, day] = dateOfBirth.split("-").map(Number);

  const dob = new Date(year, month - 1, day);

  // Check whether the date is a real calendar date
  if (
    dob.getFullYear() !== year ||
    dob.getMonth() !== month - 1 ||
    dob.getDate() !== day
  ) {
    return "Please enter a valid date of birth";
  }

  // Get today's date at local midnight
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (dob >= today) {
    return "Please enter a valid date of birth in the past";
  }

  return null;
};

// Handle duplicate database entries
const handleDatabaseError = (error, res) => {
  if (error.code === "ER_DUP_ENTRY") {
    return res.status(409).json({
      success: false,
      message: "Student ID or email address already exists",
    });
  }

  console.error("Database error:", error);

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

// GET /api/students
const getAllStudents = async (req, res) => {
  try {
    const search = req.query.search || "";

    const students = await Student.getAllStudents(search);

    return res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    return handleDatabaseError(error, res);
  }
};

// GET /api/students/:id
const getStudentById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });
    }

    const student = await Student.getStudentById(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    return handleDatabaseError(error, res);
  }
};

// POST /api/students
const createStudent = async (req, res) => {
  try {
    const student = req.body;

    const validationError = validateStudent(student);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const studentData = {
      student_id: student.student_id.trim(),
      full_name: student.full_name.trim().replace(/\s+/g, " "),
      email: student.email.trim().toLowerCase(),
      phone: student.phone.trim(),
      gender: student.gender,
      date_of_birth: String(student.date_of_birth).trim(),
      course: student.course.trim(),
      address: student.address.trim(),
    };

    const newStudentId = await Student.createStudent(studentData);

    const newStudent = await Student.getStudentById(newStudentId);

    return res.status(201).json({
      success: true,
      message: "Student registered successfully",
      data: newStudent,
    });
  } catch (error) {
    return handleDatabaseError(error, res);
  }
};

// PUT /api/students/:id
const updateStudent = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });
    }

    const existingStudent = await Student.getStudentById(id);

    if (!existingStudent) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    const student = req.body;

    const validationError = validateStudent(student);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const studentData = {
      student_id: student.student_id.trim(),
      full_name: student.full_name.trim().replace(/\s+/g, " "),
      email: student.email.trim().toLowerCase(),
      phone: student.phone.trim(),
      gender: student.gender,
      date_of_birth: String(student.date_of_birth).trim(),
      course: student.course.trim(),
      address: student.address.trim(),
    };

    await Student.updateStudent(id, studentData);

    const updatedStudent = await Student.getStudentById(id);

    return res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: updatedStudent,
    });
  } catch (error) {
    return handleDatabaseError(error, res);
  }
};

// DELETE /api/students/:id
const deleteStudent = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });
    }

    const existingStudent = await Student.getStudentById(id);

    if (!existingStudent) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    await Student.deleteStudent(id);

    return res.status(200).json({
      success: true,
      message: "Student deleted successfully",
    });
  } catch (error) {
    return handleDatabaseError(error, res);
  }
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};

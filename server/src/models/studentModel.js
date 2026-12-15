const pool = require("../config/db");

// Get all students (with optional search)
const getAllStudents = async (search = "") => {
  const sql = `
    SELECT * FROM students
    WHERE student_id LIKE ?
       OR full_name LIKE ?
       OR email LIKE ?
       OR course LIKE ?
    ORDER BY id DESC
  `;

  const searchValue = `%${search}%`;

  const [rows] = await pool.execute(sql, [
    searchValue,
    searchValue,
    searchValue,
    searchValue,
  ]);

  return rows;
};

// Get student by database ID
const getStudentById = async (id) => {
  const [rows] = await pool.execute(
    "SELECT * FROM students WHERE id = ?",
    [id]
  );

  return rows[0];
};

// Create a new student
const createStudent = async (student) => {
  const {
    student_id,
    full_name,
    email,
    phone,
    gender,
    date_of_birth,
    course,
    address,
  } = student;

  const sql = `
    INSERT INTO students (
      student_id,
      full_name,
      email,
      phone,
      gender,
      date_of_birth,
      course,
      address
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const [result] = await pool.execute(sql, [
    student_id,
    full_name,
    email,
    phone,
    gender,
    date_of_birth,
    course,
    address,
  ]);

  return result.insertId;
};

// Update an existing student
const updateStudent = async (id, student) => {
  const {
    student_id,
    full_name,
    email,
    phone,
    gender,
    date_of_birth,
    course,
    address,
  } = student;

  const sql = `
    UPDATE students
    SET
      student_id = ?,
      full_name = ?,
      email = ?,
      phone = ?,
      gender = ?,
      date_of_birth = ?,
      course = ?,
      address = ?
    WHERE id = ?
  `;

  const [result] = await pool.execute(sql, [
    student_id,
    full_name,
    email,
    phone,
    gender,
    date_of_birth,
    course,
    address,
    id,
  ]);

  return result.affectedRows;
};

// Delete a student
const deleteStudent = async (id) => {
  const [result] = await pool.execute(
    "DELETE FROM students WHERE id = ?",
    [id]
  );

  return result.affectedRows;
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};

const mysql = require("mysql2/promise");
require("dotenv").config();

// Create MySQL connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "student_management",
  port: Number(process.env.DB_PORT) || 3306,

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Test database connection
const connectDB = async () => {
  let connection;

  try {
    connection = await pool.getConnection();

    // Verify the actual connected database
    const [rows] = await connection.query(
      "SELECT DATABASE() AS database_name"
    );

    console.log("MySQL database connected successfully!");
    console.log("Connected database:", rows[0].database_name);

    // Check database tables
    const [tables] = await connection.query("SHOW TABLES");

    console.log(
      "Available tables:",
      tables.map((table) => Object.values(table)[0])
    );

  } catch (error) {
    console.error("MySQL database connection failed:", error.message);
    throw error;

  } finally {
    if (connection) {
      connection.release();
    }
  }
};

// Close database connection pool
const closeDB = async () => {
  try {
    await pool.end();
    console.log("MySQL database connection pool closed.");
  } catch (error) {
    console.error("Error closing MySQL connection pool:", error.message);
  }
};

module.exports = {
  pool,
  connectDB,
  closeDB,
};

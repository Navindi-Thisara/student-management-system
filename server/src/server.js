require("dotenv").config();

const express = require("express");
const cors = require("cors");

const db = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Welcome route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Student Management REST API",
  });
});

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API server is running",
  });
});

// Student routes
app.use("/api/students", studentRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found",
  });
});

// Start server after database connection
const startServer = async () => {
  let connection;

  try {
    // Test database connection
    connection = await db.getConnection();

    console.log("MySQL database connected successfully!");

    // Check connected database
    const [databaseResult] = await connection.query(
      "SELECT DATABASE() AS databaseName"
    );

    console.log(
      "Connected database:",
      databaseResult[0].databaseName
    );

    // Check available tables
    const [tables] = await connection.query("SHOW TABLES");

    console.log(
      "Available tables:",
      tables.map((table) => Object.values(table)[0])
    );

    // Release connection back to pool
    connection.release();
    connection = null;

    // Start Express server
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      console.log(`Student API: http://localhost:${PORT}/api/students`);
    });

  } catch (error) {
    console.error("Unable to start server:", error.message);

    if (connection) {
      connection.release();
    }

    process.exit(1);
  }
};

startServer();

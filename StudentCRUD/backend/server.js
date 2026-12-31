const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
connectDB();

// Default route
app.get("/", (req, res) => {
    res.send("Student CRUD REST API is Running");
});

// Student routes
app.use("/api/students", require("./routes/studentRoutes"));

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
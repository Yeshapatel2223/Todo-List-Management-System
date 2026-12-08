
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

// Import Todo Routes
const todoRoutes = require("./routes/todoRoutes");

// Connect API Routes
app.use("/api/todos", todoRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Todo App Backend is Running!");
});

// Server Start
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error);
  });

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// server.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

// Import routes
const todoRoutes = require("./routes/todoRoutes");

// Initialize express app
const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/todos", todoRoutes);

// Default route (optional)
app.get("/", (req, res) => {
  res.send("Todo API is running...");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running`);
});

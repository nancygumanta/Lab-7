// server.js
// LAB 7: Middleware & Advanced Routing Example with Frontend

const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");

const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
const todoRoutes = require("./routes/todos");
const userRoutes = require("./routes/users");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(morgan("dev"));
app.use(logger);

// Serve static files from 'public' folder (for index.html)
app.use(express.static(path.join(__dirname, "public")));

// API routes
app.use("/api/todos", todoRoutes);
app.use("/api/users", userRoutes);

// Invalid route handler
app.use((req, res, next) => {
  next({ status: 404, message: "Route not found" });
});

// Error handler (always last)
app.use(errorHandler);

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));

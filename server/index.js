const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// =====================
// MIDDLEWARES
// =====================
app.use(cors());
app.use(express.json());

// =====================
// DATABASE CONNECTION
// =====================
mongoose
  .connect("mongodb://127.0.0.1:27017/smart-campus")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });

// =====================
// ROUTES
// =====================
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Smart Campus Backend Running 🚀");
});

// =====================
// START SERVER
// =====================
app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});

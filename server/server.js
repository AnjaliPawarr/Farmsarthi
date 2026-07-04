
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const marketRoutes = require("./routes/marketRoutes");
const weatherRoutes = require("./routes/weatherRoutes");
const connectDB = require("./config/db");
const dashboardRoutes = require("./routes/dashboardRoutes");
const farmerRoutes = require("./routes/farmerRoutes");
const cropRoutes = require("./routes/cropRoutes");
const authRoutes = require("./routes/authRoutes");

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/farmers", farmerRoutes);
app.use("/api/crops", cropRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/weather", weatherRoutes);
app.use("/api/market", marketRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("FarmSarthi Backend is Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
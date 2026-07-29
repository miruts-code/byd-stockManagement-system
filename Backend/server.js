require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const carModelRoutes = require("./src/routes/carModelRoutes");
const authRoutes = require("./src/routes/authRoutes");

app.use("/api/car-models", carModelRoutes);
app.use("/api/auth", authRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

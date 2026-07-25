const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const carModelRoutes = require("./src/routes/carModelRoutes");

app.use("/api/car-models", carModelRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

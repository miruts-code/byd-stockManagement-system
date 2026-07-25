const express = require("express");
const router = express.Router();

const {
  getAllCarModels,
  createCarModel,
} = require("../controllers/carModelController");

router.get("/", getAllCarModels);
router.post("/", createCarModel);

module.exports = router;

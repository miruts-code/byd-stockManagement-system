const express = require("express");
const router = express.Router();

const { verifyToken, requireAdmin } = require("../middleware/authMiddleware");
const {
  getAllUsers,
  createUser,
  updateUser,
} = require("../controllers/userController");

// Every route here requires a logged-in ADMIN. There is no public route
// in this router — account creation only ever happens through here.
router.use(verifyToken, requireAdmin);

router.get("/", getAllUsers);
router.post("/", createUser);
router.patch("/:id", updateUser);

module.exports = router;

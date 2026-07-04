const express = require("express");
const router = express.Router();

const {
  registerFarmer,
  getAllFarmers,
  getFarmerById,
  updateFarmer,
  deleteFarmer,
  getFarmerProfile,
  updateFarmerProfile,
} = require("../controllers/farmerController");

// Register Farmer
router.post("/register", registerFarmer);

// Get All Farmers
router.get("/", getAllFarmers);

// Profile
router.get("/profile/:id", getFarmerProfile);
router.put("/profile/:id", updateFarmerProfile);

// Get Farmer By ID
router.get("/:id", getFarmerById);

// Update Farmer
router.put("/:id", updateFarmer);

// Delete Farmer
router.delete("/:id", deleteFarmer);

module.exports = router;
const express = require("express");
const router = express.Router();

const upload = require("../middlewares/upload");

const {
  addCrop,
  getAllCrops,
  getCropById,
  getCropsByFarmer,
  updateCrop,
  deleteCrop,
} = require("../controllers/cropController");

// Add Crop (Image Upload)
router.post("/", upload.single("image"), addCrop);

// Get All Crops
router.get("/", getAllCrops);

// Get Crops By Farmer
router.get("/farmer/:farmerId", getCropsByFarmer);

// Get Crop By ID
router.get("/:id", getCropById);

// Update Crop
router.put("/:id", updateCrop);

// Delete Crop
router.delete("/:id", deleteCrop);

module.exports = router;
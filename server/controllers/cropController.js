const Crop = require("../models/Crop");
const cloudinary = require("../config/cloudinary");
const fs = require("fs");

// ======================
// Add Crop
// ======================
const addCrop = async (req, res) => {
  try {
    let imageUrl = "";

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "FarmSarthi/Crops",
      });

      imageUrl = result.secure_url;

      fs.unlinkSync(req.file.path);
    }

    const crop = await Crop.create({
      cropName: req.body.cropName,
      season: req.body.season,
      quantity: req.body.quantity,
      price: req.body.price,
      farmerId: req.body.farmerId,
      image: imageUrl,
    });

    res.status(201).json({
      success: true,
      message: "Crop Added Successfully",
      crop,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================
// Get All Crops
// ======================
const getAllCrops = async (req, res) => {
  try {
    const crops = await Crop.find().populate("farmerId");

    res.status(200).json({
      success: true,
      count: crops.length,
      crops,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================
// Get Crop By ID
// ======================
const getCropById = async (req, res) => {
  try {
    const crop = await Crop.findById(req.params.id).populate("farmerId");

    if (!crop) {
      return res.status(404).json({
        success: false,
        message: "Crop not found",
      });
    }

    res.status(200).json({
      success: true,
      crop,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================
// Get Crops By Farmer
// ======================
const getCropsByFarmer = async (req, res) => {
  try {
    const crops = await Crop.find({
      farmerId: req.params.farmerId,
    }).populate("farmerId");

    res.status(200).json({
      success: true,
      count: crops.length,
      crops,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================
// Update Crop
// ======================
const updateCrop = async (req, res) => {
  try {
    const crop = await Crop.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!crop) {
      return res.status(404).json({
        success: false,
        message: "Crop not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Crop Updated Successfully",
      crop,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================
// Delete Crop
// ======================
const deleteCrop = async (req, res) => {
  try {
    const crop = await Crop.findByIdAndDelete(req.params.id);

    if (!crop) {
      return res.status(404).json({
        success: false,
        message: "Crop not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Crop Deleted Successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================
// Exports
// ======================
module.exports = {
  addCrop,
  getAllCrops,
  getCropById,
  getCropsByFarmer,
  updateCrop,
  deleteCrop,
};
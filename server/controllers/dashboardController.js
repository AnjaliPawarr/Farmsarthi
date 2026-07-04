const Farmer = require("../models/Farmer");
const Crop = require("../models/Crop");

const getDashboardStats = async (req, res) => {
  try {
    const totalFarmers = await Farmer.countDocuments();
    const totalCrops = await Crop.countDocuments();

    res.status(200).json({
      success: true,
      totalFarmers,
      totalCrops,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};
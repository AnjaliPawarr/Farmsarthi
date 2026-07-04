const getMarketPrices = async (req, res) => {
  try {
    const prices = [
      {
        crop: "Wheat",
        price: 2750,
        market: "Bhopal",
      },
      {
        crop: "Rice",
        price: 3200,
        market: "Indore",
      },
      {
        crop: "Soybean",
        price: 5100,
        market: "Betul",
      },
      {
        crop: "Maize",
        price: 2150,
        market: "Nagpur",
      },
    ];

    res.status(200).json({
      success: true,
      prices,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getMarketPrices,
};
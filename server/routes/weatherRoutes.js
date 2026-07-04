const express = require("express");
const router = express.Router();

const {
  getWeather,
  getForecast,
  getWeatherByLocation,
  getForecastByLocation,
} = require("../controllers/weatherController");

// =========================
// Weather by City
// =========================
router.get("/", getWeather);

// =========================
// 5-Day Forecast by City
// =========================
router.get("/forecast", getForecast);

// =========================
// Weather by Current Location
// Example:
// /weather/location?lat=23.25&lon=77.41
// =========================
router.get("/location", getWeatherByLocation);

// =========================
// 5-Day Forecast by Current Location
// Example:
// /weather/forecast/location?lat=23.25&lon=77.41
// =========================
router.get("/forecast/location", getForecastByLocation);

module.exports = router;
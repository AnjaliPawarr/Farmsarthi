const axios = require("axios");

// =========================
// Current Weather By City
// =========================
const getWeather = async (req, res) => {
  try {
    const city = req.query.city || "Bhopal";

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.WEATHER_API_KEY}&units=metric`
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Weather data not found",
    });
  }
};

// =========================
// 5-Day Forecast By City
// =========================
const getForecast = async (req, res) => {
  try {
    const city = req.query.city || "Bhopal";

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${process.env.WEATHER_API_KEY}&units=metric`
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Forecast data not found",
    });
  }
};

// =========================
// Current Weather By Location
// =========================
const getWeatherByLocation = async (req, res) => {
  try {
    const { lat, lon } = req.query;

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${process.env.WEATHER_API_KEY}&units=metric`
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Location weather not found",
    });
  }
};

// =========================
// 5-Day Forecast By Location
// =========================
const getForecastByLocation = async (req, res) => {
  try {
    const { lat, lon } = req.query;

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${process.env.WEATHER_API_KEY}&units=metric`
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Location forecast not found",
    });
  }
};

module.exports = {
  getWeather,
  getForecast,
  getWeatherByLocation,
  getForecastByLocation,
};
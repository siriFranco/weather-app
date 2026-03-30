// src/controllers/weatherController.js
const { getWeather } = require('../services/weatherService');

exports.getWeatherController = async (req, res) => {
  try {
    const city = req.query.city;
    const data = await getWeather(city);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
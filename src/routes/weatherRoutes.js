// src/routes/weatherRoutes.js
const express = require('express');
const router = express.Router();
const { getWeatherController } = require('../controllers/weatherController');

router.get('/weather', getWeatherController);

module.exports = router;
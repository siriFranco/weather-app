const axios = require('axios');

async function getWeather(cities, days = 1) {
  try {
    if (!cities) {
      throw new Error('Debes proporcionar al menos una ciudad');
    }

    const cityList = Array.isArray(cities) ? cities : [cities];
    const results = [];

    for (const city of cityList) {
      try {
        // 1. Geocoding
        const geoRes = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
          params: { name: city, count: 1 }
        });

        if (!geoRes.data.results || geoRes.data.results.length === 0) {
          throw new Error('Ciudad no encontrada');
        }

        const { latitude, longitude, name, country } = geoRes.data.results[0];

        // 2. Weather con humedad y lluvia
        const weatherRes = await axios.get('https://api.open-meteo.com/v1/forecast', {
          params: {
            latitude,
            longitude,
            current_weather: true,
            hourly: "relative_humidity_2m",
            daily: "temperature_2m_max,temperature_2m_min,precipitation_sum",
            forecast_days: days
          }
        });

        const data = weatherRes.data;

        results.push({
          city: name,
          country,
          current: {
            temperature: data.current_weather.temperature,
            windspeed: data.current_weather.windspeed,
            time: data.current_weather.time,
            humidity: data.hourly.relative_humidity_2m?.[0] // primera hora disponible
          },
          daily: {
            dates: data.daily.time,
            max: data.daily.temperature_2m_max,
            min: data.daily.temperature_2m_min,
            rain: data.daily.precipitation_sum
          }
        });

      } catch (error) {
        results.push({
          city,
          error: error.message
        });
      }
    }

    return results;

  } catch (error) {
    throw new Error(error.message || 'Error general');
  }
}

module.exports = { getWeather };
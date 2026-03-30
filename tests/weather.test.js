const axios = require('axios');
const { getWeather } = require('../src/services/weatherService');

jest.mock('axios'); // 👈 aquí activas el mock

describe('Weather Service con mocks', () => {

  test('debería obtener clima sin llamar a la API real', async () => {

    // Mock de geocoding
    axios.get
      .mockResolvedValueOnce({
        data: {
          results: [{
            latitude: 51.5074,
            longitude: -0.1278,
            name: "London",
            country: "United Kingdom"
          }]
        }
      })

      // Mock de weather
      .mockResolvedValueOnce({
        data: {
          current_weather: {
            temperature: 20,
            windspeed: 10,
            time: "2026-03-29"
          },
          hourly: {
            relative_humidity_2m: [60]
          },
          daily: {
            time: ["2026-03-29"],
            temperature_2m_max: [22],
            temperature_2m_min: [15],
            precipitation_sum: [2]
          }
        }
      });

    const result = await getWeather("London", 1);

    expect(result[0].city).toBe("London");
    expect(result[0].current.temperature).toBe(20);
    expect(result[0].current.humidity).toBe(60);
  });

});
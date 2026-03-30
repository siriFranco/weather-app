const { getWeather } = require('../src/services/weatherService');

async function runRealTest() {
  try {
    const cities = ["London", "Tokyo", "FakeCity"];
    const days = 3;

    const results = await getWeather(cities, days);

    results.forEach(result => {
      if (result.error) {
        console.error(`❌ ${result.city}: ${result.error}`);
      } else {
        console.log(`\n🌍 ${result.city}, ${result.country}`);
        console.log(`🌡 Temp: ${result.current.temperature}°C`);
        console.log(`💨 Viento: ${result.current.windspeed} km/h`);
        console.log(`💧 Humedad: ${result.current.humidity}%`);

        console.log("📅 Pronóstico:");
        result.daily.dates.forEach((date, i) => {
          console.log(
            `  ${date} → Max: ${result.daily.max[i]}°C | Min: ${result.daily.min[i]}°C | 🌧 Lluvia: ${result.daily.rain[i]} mm`
          );
        });
      }
    });

  } catch (error) {
    console.error("🚨 Error general:", error.message);
  }
}

runRealTest();
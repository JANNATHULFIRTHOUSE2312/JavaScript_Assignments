const https = require('https');
const cities = [
  { name: "Chennai", lat: 13.0827, lon: 80.2707 },
  { name: "New York", lat: 40.7128, lon: -74.0060 },
  { name: "Tokyo", lat: 35.6762, lon: 139.6503 }
];
function fetchWeather(city) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`;

  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';

      res.on('data', chunk => data += chunk);
      
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve({
            city: city.name,
            weather: parsed.current_weather
          });
        } catch (err) {
          reject(`Error parsing weather data for ${city.name}`);
        }
      });

    }).on('error', () => {
      reject(`Error fetching weather for ${city.name}`);
    });
  });
}
function displayWeatherForCities() {
  console.log('Fetching current weather for your favorite cities...\n');

  // Run all fetches in parallel
  Promise.all(cities.map(fetchWeather))
    .then(results => {
      results.forEach(({ city, weather }) => {
        console.log(`🌆  ${city}`);
        console.log(`   🌡️  Temperature: ${weather.temperature} °C`);
        console.log(`   💨 Wind Speed: ${weather.windspeed} km/h`);
        console.log(`   🧭 Wind Direction: ${weather.winddirection}°`);
        console.log(`   🕒 Time: ${weather.time}`);
        console.log('-----------------------------------------');
      });
    })
    .catch(err => {
      console.error( err);
    });
}
displayWeatherForCities();

const https = require('https');

// Chennai coordinates
const latitude = 13.0827;
const longitude = 80.2707;

// Build Open-Meteo API URL
const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;


function getWeather(callback) {
  https.get(url, (res) => {
    let data = '';

   
    res.on('data', chunk => {
      data += chunk;
    });

   
    res.on('end', () => {
      try {
        const parsed = JSON.parse(data);
        callback(null, parsed.current_weather);
      } catch (e) {
        callback('Error parsing weather data');
      }
    });

  }).on('error', (err) => {
    callback('Error fetching weather data');
  });
}


function displayWeather() {
  console.log('\x1b[36m%s\x1b[0m', 'Fetching current weather in Chennai...\n');

  getWeather((err, weather) => {
    if (err) {
      console.error('\x1b[31m%s\x1b[0m', err);
      return;
    }

    console.log('🌤️  Current Weather in Chennai:');   
    console.log(`🌡️  Temperature: ${weather.temperature} °C`);
    console.log(`💨 Wind Speed: ${weather.windspeed} km/h`);
    console.log(`🧭 Wind Direction: ${weather.winddirection}°`);
    console.log(`🕒 Time: ${weather.time}`);
    
  });
}
displayWeather();

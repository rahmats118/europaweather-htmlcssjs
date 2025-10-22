async function loadCities() {
  const response = await fetch('data/city_coordinates.csv');
  const text = await response.text();
  const lines = text.split('\n').slice(1);
  const select = document.getElementById('citySelect');

  lines.forEach(line => {
    const [lat, lon, city, country] = line.split(',');
    if (lat && lon && city) {
      const opt = document.createElement('option');
      opt.value = `${lat},${lon}`;
      opt.textContent = `${city.trim()}, ${country ? country.trim() : ''}`;
      select.appendChild(opt);
    }
  });
}

async function getWeather(lat, lon) {
  const url = `https://www.7timer.info/bin/api.pl?lon=${lon}&lat=${lat}&product=civil&output=json`;
  const response = await fetch(url);
  const data = await response.json();
  displayWeather(data);
}

// Fungsi untuk membuat nama kondisi cuaca lebih rapi dan terbaca
function formatCondition(condition) {
  if (!condition) return '';
  return condition
    .toLowerCase()
    .replace(/([a-z])([A-Z])/g, '$1 $2') // tambahkan spasi sebelum huruf besar
    .replace(/([a-z]+)(day|night)/gi, '$1 $2') // tambahkan spasi sebelum 'day' atau 'night'
    .replace(/\b\w/g, char => char.toUpperCase()); // kapitalisasi tiap kata
}

function displayWeather(data) {
  const container = document.getElementById('weatherContainer');
  const forecast = document.getElementById('forecastCards');
  forecast.innerHTML = '';
  container.classList.remove('hidden');

  const weather = data.dataseries.slice(0, 7);
  const iconMap = {
    clear: 'clear.png',
    pcloudy: 'pcloudy.png',
    mcloudy: 'mcloudy.png',
    cloudy: 'cloudy.png',
    rain: 'rain.png',
    lightrain: 'lightrain.png',
    ishower: 'ishower.png',
    oshower: 'oshower.png',
    snow: 'snow.png',
    lightsnow: 'lightsnow.png',
    rainsnow: 'rainsnow.png',
    ts: 'tstorm.png',
    tsrain: 'tsrain.png',
    tstrom: 'tstrom.png',
    fog: 'fog.png',
    humid: 'humid.png',
    windy: 'windy.png'
  };

  weather.forEach((day, i) => {
    const card = document.createElement('div');
    card.classList.add('weather-card');

    const date = new Date();
    date.setDate(date.getDate() + i);
    const dateStr = date.toDateString().split(' ');
    const iconName = iconMap[day.weather] || 'clear.png';

    card.innerHTML = `
      <h4>${dateStr[0]} ${dateStr[1]} ${dateStr[2]}</h4>
      <img src="images/${iconName}" alt="${day.weather}">
      <p class="condition">${formatCondition(day.weather)}</p>
      <p>High: ${day.temp2m + 2} °C</p>
      <p>Low: ${day.temp2m - 5} °C</p>
    `;
    forecast.appendChild(card);
  });
}

document.getElementById('searchBtn').addEventListener('click', () => {
  const selected = document.getElementById('citySelect').value;
  if (!selected) return alert('Please select a city first!');
  const [lat, lon] = selected.split(',');
  getWeather(lat, lon);
});

loadCities();

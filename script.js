const apiKey = "841160f05aaecc2375e40604b1991f57";

function updateDateTime() {
  const now = new Date();
  document.getElementById("dateTime").innerText =
    now.toLocaleString();
}

updateDateTime();
setInterval(updateDateTime, 1000);

function getWeather() {
  const city = document.getElementById("cityInput").value;
  const result = document.getElementById("weatherResult");

  if (!city) {
    result.innerHTML = "⚠️ Please enter a city name";
    return;
  }

  result.innerHTML = "⏳ Fetching weather...";

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(res => res.json())
    .then(data => {
      if (data.cod !== 200) {
        result.innerHTML = "❌ City not found";
        return;
      }

      result.innerHTML = `
  <h3>${data.name}, ${data.sys.country}</h3>
  <img 
    src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" 
    alt="weather icon"
  >
  <p>🌡 Temperature: ${data.main.temp} °C</p>
  <p>🤒 Feels Like: ${data.main.feels_like} °C</p>
  <p>☁ Weather: ${data.weather[0].description}</p>
  <p>💧 Humidity: ${data.main.humidity}%</p>
  <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
`;

    })
    .catch(() => {
      result.innerHTML = "⚠️ Error fetching data";
    });
}

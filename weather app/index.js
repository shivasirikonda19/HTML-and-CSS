const apiKey = "8e49a45fefa4adcab2b1c3eb5d3464d7"

function getWeather() {
  const city = document.getElementById("cityInput").value;

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      const weatherResult = document.getElementById("weatherResult");

      if (data.cod === "404") {
        weatherResult.innerHTML = "❌ City not found";
        return;
      }

      weatherResult.innerHTML = `     
        <h3>${data.name}</h3>
        <p>🌡️ Temp: ${data.main.temp} °C</p>
        <p>☁️ Weather: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬️ Wind: ${data.wind.speed} m/s</p>
      `;
    })
    .catch(error => {
      console.log(error);
    });
}

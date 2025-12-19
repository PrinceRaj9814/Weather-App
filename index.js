const API_KEY = "04727c2e43f9b2ce0c3b23fbab29bf62";

const elements = {
  location: document.getElementById("location"),
  weather: document.getElementById("weather"),
  icon: document.getElementById("icon"),
  temp: document.getElementById("temp"),
  feels: document.getElementById("feels"),
  wind: document.getElementById("wind"),
  humidity: document.getElementById("humidity"),
  pressure: document.getElementById("pressure"),
  visibility: document.getElementById("visibility")
};

function displayWeather(data) {
  elements.location.textContent = `${data.name}, ${data.sys.country}`;
  elements.weather.textContent = `${data.weather[0].main} - ${data.weather[0].description}`;

  elements.icon.src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  elements.temp.textContent = ` Temperature: ${data.main.temp} °C`;
  elements.feels.textContent = ` Feels Like: ${data.main.feels_like} °C`;

  elements.wind.textContent =
    ` Wind Speed: ${(data.wind.speed * 3.6).toFixed(1)} km/h`;

  elements.humidity.textContent = ` Humidity: ${data.main.humidity}%`;
  elements.pressure.textContent = ` Pressure: ${data.main.pressure} hPa`;
  elements.visibility.textContent = ` Visibility: ${data.visibility / 1000} km`;
}

async function fetchWeather(city) {
  const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) throw new Error("City not found");

    displayWeather(data);
  } catch {
    elements.location.textContent = "City not found";
    Object.keys(elements).forEach(key => {
      if (key !== "location" && key !== "icon") {
        elements[key].textContent = "";
      }
    });
    elements.icon.src = "";
  }
}

document.getElementById("searchForm").addEventListener("submit", e => {
  e.preventDefault();
  const city = document.getElementById("cityInput").value.trim();
  if (city) fetchWeather(city);
  e.target.reset();
});

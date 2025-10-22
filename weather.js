// weather.js — Glass Weather Dashboard
const API_KEY = "ff17cc523dfb1fb92485202178e5433a";
const form = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");
const weatherResult = document.getElementById("weather-result");
const errorMsg = document.getElementById("error-msg");

const cityNameEl = document.getElementById("city-name");
const weatherIconEl = document.getElementById("weather-icon");
const weatherDescEl = document.getElementById("weather-desc");
const temperatureEl = document.getElementById("temperature");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");

const popularCities = ["Lagos", "Abuja", "New York", "London", "Tokyo"];
const popularContainer = document.getElementById("popular-cities");

// Create popular city buttons
popularCities.forEach(city => {
  const btn = document.createElement("button");
  btn.textContent = city;
  btn.className = "px-3 py-1 bg-cyan-600 hover:bg-cyan-500 rounded-md text-white text-sm transition";
  btn.addEventListener("click", () => fetchWeather(city));
  popularContainer.appendChild(btn);
});

// Fetch weather function
async function fetchWeather(city) {
  if (!city) return;

  weatherResult.classList.add("hidden");
  errorMsg.textContent = "";

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );
    const data = await res.json();

    if (data.cod !== 200) {
      errorMsg.textContent = data.message || "City not found!";
      return;
    }

    // Update UI
    cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
    weatherIconEl.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    weatherIconEl.alt = data.weather[0].description;
    weatherDescEl.textContent = data.weather[0].description;
    temperatureEl.textContent = `${Math.round(data.main.temp)}°C`;
    humidityEl.textContent = `Humidity: ${data.main.humidity}%`;
    windEl.textContent = `Wind: ${data.wind.speed} m/s`;

    weatherResult.classList.remove("hidden");
  } catch (err) {
    errorMsg.textContent = "Unable to fetch weather. Please try again.";
    console.error(err);
  }
}

// Handle form submission
form.addEventListener("submit", e => {
  e.preventDefault();
  const city = cityInput.value.trim();
  fetchWeather(city);
  cityInput.value = "";
});

// Optionally: fetch default city on load
fetchWeather("Lagos");

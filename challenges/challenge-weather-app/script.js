// weather-app/script.js

// DOM Elements
// Get references to all necessary HTML elements to interact with them.
const cityInput = document.getElementById('search-tf');
const searchForm = document.getElementById('search');
const photoFigure = document.getElementById('photo');
const conditionsP = document.getElementById('conditions');
const creditUserLink = document.getElementById('credit-user');
const creditPlatformLink = document.getElementById('credit-platform');
const thumbsDiv = document.getElementById('thumbs');

// function to fetch weather data from OpenWeatherMap API.
// it takes a city name and returns its description, temperature, and name.
async function getWeather(city) {
  // ensure the API key is available from the global CONFIG object.
  if (!window.CONFIG || !window.CONFIG.weatherKey) {
    throw new Error("OpenWeatherMap API Key is not configured!");
  }

  // construct the API URL with the city, API key, and metric units.
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${window.CONFIG.weatherKey}&units=metric`;

  // make the API request.
  const response = await fetch(url);

  // handle HTTP errors (e.g., 404 for city not found, or other server errors).
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`City "${city}" not found.`);
    }
    throw new Error(`Error fetching weather data: ${response.statusText}`);
  }

  // parse the JSON response.
  const data = await response.json();

  // return relevant weather information.
  return {
    description: data.weather[0].description, // e.g., "light rain"
    temp: data.main.temp,
    city: data.name
  };
}

// event listener for the search form.
searchForm.addEventListener('submit', async (e) => {
  e.preventDefault(); // Prevent the default form submission.

  const city = cityInput.value.trim(); // Get the city name from the input.

  if (!city) {
    alert("Please enter a city name.");
    return;
  }

  try {
    const weatherData = await getWeather(city); // Fetch weather data for the city.

    // update the UI with the weather data.
    conditionsP.textContent = weatherData.description;
    photoFigure.src = weatherData.city;
  } catch (error) {
    console.error(error);
    conditionsP.textContent = "Error fetching weather data.";
  }
});


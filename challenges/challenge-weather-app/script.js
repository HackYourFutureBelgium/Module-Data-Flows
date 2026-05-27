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

// function to fetch photos from Unsplash API based on a query (weather description).
async function getPhotos(query) {
  // ensure the Access Key is available from the global CONFIG object.
  if (!window.CONFIG || !window.CONFIG.unsplashKey) {
    throw new Error("Unsplash Access Key is not configured!");
  }

  // construct the API URL with the query and Access Key.
  const url = `https://api.unsplash.com/search/photos?query=${query}&client_id=${window.CONFIG.unsplashKey}`;

  // make the API request.
  const response = await fetch(url);

  // handle HTTP errors.
  if (!response.ok) {
    throw new Error(`Error fetching photos: ${response.statusText}`);
  }

  // parse the JSON response.
  const data = await response.json();

  // return the array of photo results.
  return data.results; // array of photo objects with urls
}

// function to display weather information and photos on the webpage.
function displayPhotos(photos, description, city, temp) {
  // clear previous content from the photo gallery and thumbnails.
  thumbsDiv.innerHTML = '';
  photoFigure.innerHTML = '';
  conditionsP.textContent = '';
  creditUserLink.textContent = '';
  creditUserLink.href = '#';

  // if no photos are returned, display a message.
  if (photos.length === 0) {
    photoFigure.innerHTML = '<p>No images found for this weather description.</p>';
    return;
  }

  // display weather conditions (city, temperature, description).
  conditionsP.textContent = `${city}: ${Math.round(temp)}°C, ${description}`;

  // display the first photo as the main image.
  const firstPhoto = photos[0];
  const mainImg = document.createElement('img');
  mainImg.src = firstPhoto.urls.regular;
  mainImg.alt = firstPhoto.alt_description || description; // Use alt_description or weather description
  photoFigure.appendChild(mainImg);

  // set photographer credits for the main image.
  if (firstPhoto.user && firstPhoto.user.name) {
    creditUserLink.textContent = firstPhoto.user.name;
    creditUserLink.href = firstPhoto.user.links.html || '#';
  }
  creditPlatformLink.href = 'https://unsplash.com/'; // Link to Unsplash platform

  // create and display clickable thumbnails.
  photos.forEach((photo, index) => {
    const thumbImg = document.createElement('img');
    thumbImg.src = photo.urls.thumb;
    thumbImg.alt = photo.alt_description || description;
    thumbImg.classList.add('thumb-item'); // Add a class for styling/selection

    // highlight the first thumbnail as active by default.
    if (index === 0) {
      thumbImg.classList.add('active');
    }

    // add click event listener for each thumbnail to change the main image.
    thumbImg.addEventListener('click', () => {
      // update the main image source and alt text.
      mainImg.src = photo.urls.regular;
      mainImg.alt = photo.alt_description || description;

      // update photographer credits for the newly selected main image.
      if (photo.user && photo.user.name) {
        creditUserLink.textContent = photo.user.name;
        creditUserLink.href = photo.user.links.html || '#';
      } else {
        creditUserLink.textContent = '';
        creditUserLink.href = '#';
      }

      // remove 'active' class from all thumbnails and add to the clicked one.
      document.querySelectorAll('.thumb-item').forEach(el => el.classList.remove('active'));
      thumbImg.classList.add('active');
    });
    thumbsDiv.appendChild(thumbImg); // Add thumbnail to the thumbnails container.
  });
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

// main asynchronous function to orchestrate fetching weather and photos.
async function loadWeather(event) {
  // prevent default form submission behavior (page reload).
  if (event) event.preventDefault();

  // get the city name from the input field, removing leading/trailing whitespace.
  const city = cityInput.value.trim();

  // if the city input is empty, alert the user and stop execution.
  if (!city) {
    alert('Please enter a city name.');
    return;
  }

  try {
    // fetch weather data for the specified city.
    const weatherData = await getWeather(city);
    // fetch photos based on the weather description.
    const photos = await getPhotos(weatherData.description);
    // display all fetched information on the page.
    displayPhotos(photos, weatherData.description, weatherData.city, weatherData.temp);
  } catch (error) {
    // catch and display any errors during the fetching/display process.
    console.error(error);
    alert('Error: ' + error.message);
  }
}

// Set a default city (e.g., London) in the input field when the page loads.
window.addEventListener('load', () => {
    cityInput.value = 'London';
    loadWeather(); // Load weather for the default city immediately.
});

// event listener for the form submission (when the "Go" button is clicked or Enter is pressed).
searchForm.addEventListener('submit', loadWeather);


const API_URL = "https://xkcd.now.sh/?comic=latest";

// Function responsible for making the API call and managing the data flow
async function fetchLatestComic() {
  try {
    const response = await fetch(API_URL);

    // Handle HTTP errors manually since fetch doesn't reject on 4xx/5xx status codes
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();

    // Requirement: Log the received data to the console
    console.log("Received xkcd comic data:", data);

    // Render the image and details into the DOM
    renderComic(data);
  } catch (error) {
    // Requirement: Incorporate error handling
    console.error("Failed to execute fetch request:", error);
    renderError(error.message);
  }
}

// Function to update DOM elements and inject the img property into an <img> tag
function renderComic(comicData) {
  const titleElement = document.getElementById("comic-title");
  const dateElement = document.getElementById("comic-date");
  const contentElement = document.getElementById("comic-content");

  titleElement.textContent = comicData.title;
  dateElement.textContent = `Published: ${comicData.day}/${comicData.month}/${comicData.year}`;

  // Create the image element dynamically
  const imgElement = document.createElement("img");
  imgElement.src = comicData.img;
  imgElement.alt = comicData.alt;
  imgElement.title = comicData.alt;
  imgElement.className = "comic-img";

  contentElement.innerHTML = "";
  contentElement.appendChild(imgElement);
}

// Fallback function to display clear error messages inside the UI
function renderError(errorMessage) {
  const titleElement = document.getElementById("comic-title");
  const contentElement = document.getElementById("comic-content");

  titleElement.textContent = "An error occurred";
  contentElement.innerHTML = `<p class="error-message">Details: ${errorMessage}</p>`;
}

// Run the script on load
fetchLatestComic();

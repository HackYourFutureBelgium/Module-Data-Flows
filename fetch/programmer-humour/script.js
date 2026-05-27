// script.js for Programmer Humour challenge

// DOM Elements
// get references to HTML elements where comic data will be displayed.
const comicImg = document.getElementById('comic-img');
const comicTitle = document.getElementById('comic-title');
const comicAltText = document.getElementById('comic-alt-text');
const loadingMessage = document.getElementById('loading-message');
const errorMessage = document.getElementById('error-message');

// function to fetch the latest XKCD comic from the API.
async function fetchXkcdComic() {
    // Show loading message and hide previous error/comic.
    loadingMessage.classList.remove('hidden');
    errorMessage.classList.add('hidden');
    comicImg.classList.add('hidden'); // Hide image while loading
    comicTitle.classList.add('hidden');
    comicAltText.classList.add('hidden');

    try {
        // make an API call to the XKCD proxy for the latest comic.
        const response = await fetch('https://xkcd.now.sh/?comic=latest');

        // check if the network response was successful.
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // parse the JSON data from the response.
        const data = await response.json();

        // log the received data to the console for debugging/inspection.
        console.log('Received XKCD data:', data);

        // render the 'img' property (comic image URL) into an <img> tag.
        comicImg.src = data.img;
        comicImg.alt = data.alt; // Set alt text for accessibility
        comicTitle.textContent = data.title; // Display the comic title
        comicAltText.textContent = `Alt text: ${data.alt}`; // Display the alt text explicitly

        // hide loading message and show the comic.
        loadingMessage.classList.add('hidden');
        comicImg.classList.remove('hidden');
        comicTitle.classList.remove('hidden');
        comicAltText.classList.remove('hidden');

    } catch (error) {
        // incorporate error handling: log the error and display an error message on the page.
        console.error('Error fetching XKCD comic:', error);
        loadingMessage.classList.add('hidden'); // Hide loading message
        errorMessage.textContent = `Failed to load comic: ${error.message}. Please try again later.`;
        errorMessage.classList.remove('hidden'); // Show error message
    }
}

// call the function to fetch and display the comic when the page loads.
window.addEventListener('load', fetchXkcdComic);
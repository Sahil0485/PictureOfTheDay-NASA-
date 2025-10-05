const apiKey = '5fgou8g1DqJrMDg8ahYlaEShj65kdgUIiQc6b4Wo';
const apiUrl = 'https://api.nasa.gov/planetary/apod';

// Elements from the DOM
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const currentImageContainer = document.getElementById('current-image-container');
const currentImage = document.getElementById('current-image');
const currentDescription = document.getElementById('current-description');
const searchHistory = document.getElementById('search-history');

// Fetch current image of the day on page load
window.onload = function() {
    // Set max date to today
    const today = new Date().toISOString().split('T')[0];
    searchInput.setAttribute('max', today);  // Set max to today's date
    searchInput.value = today; // Set default date to today

    getCurrentImageOfTheDay();
    addSearchToHistory();
}

// Get the current image of the day
function getCurrentImageOfTheDay() {
    const currentDate = new Date().toISOString().split('T')[0];
    const url = `${apiUrl}?api_key=${apiKey}&date=${currentDate}`;
    
    fetch(url)
        .then(response => response.json())
        .then(data => {
            currentImage.src = data.url;
            currentDescription.textContent = data.explanation;
        })
        .catch(error => {
            currentImageContainer.innerHTML = `<p>Error fetching the current image. Please try again later.</p>`;
        });
}

// Get image for the selected date
function getImageOfTheDay(date) {
    const url = `${apiUrl}?api_key=${apiKey}&date=${date}`;
    
    fetch(url)
        .then(response => response.json())
        .then(data => {
            currentImage.src = data.url;
            currentDescription.textContent = data.explanation;
            saveSearch(date);
            addSearchToHistory();
        })
        .catch(error => {
            currentImageContainer.innerHTML = `<p>Error fetching image for ${date}. Please try again later.</p>`;
        });
}

// Save the search date to local storage
function saveSearch(date) {
    let searches = JSON.parse(localStorage.getItem('searches')) || [];
    if (!searches.includes(date)) {
        searches.push(date);
        localStorage.setItem('searches', JSON.stringify(searches));
    }
}

// Add search history to the list
function addSearchToHistory() {
    const searches = JSON.parse(localStorage.getItem('searches')) || [];
    searchHistory.innerHTML = '';
    searches.forEach(date => {
        const li = document.createElement('li');
        li.textContent = date;
        li.addEventListener('click', function() {
            getImageOfTheDay(date);
        });
        searchHistory.appendChild(li);
    });
}

// Handle form submission
searchForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const selectedDate = searchInput.value;

    // Ensure the selected date is not in the future
    const today = new Date().toISOString().split('T')[0];
    if (selectedDate > today) {
        alert("You cannot select a future date.");
        return;
    }

    if (selectedDate) {
        getImageOfTheDay(selectedDate);
    }
});

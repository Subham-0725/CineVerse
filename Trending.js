// API configuration
const API_KEY = new URLSearchParams({ api_key: localStorage.getItem('cineverse.tmdbApiKey') || '' }).toString();
const BASE_URL = 'https://api.themoviedb.org/3';
const API_URL = BASE_URL + '/discover/movie?sort_by=popularity.desc&' + API_KEY;
const IMG_URL = 'https://image.tmdb.org/t/p/w500';
const searchURL = BASE_URL + '/search/movie?' + API_KEY;

// DOM Elements
const moviesContainer = document.getElementById('movies-container');
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');

// Fetch and display popular movies on page load
getMovies(API_URL);

// Function to fetch movies from API
function getMovies(url) {
    fetch(url)
        .then(response => response.json())
        .then(data => {
            displayMovies(data.results);
        })
        .catch(error => {
            console.error('Error fetching movies:', error);
        });
}

// Function to display movies
function displayMovies(movies) {
    moviesContainer.innerHTML = ''; 
    movies.forEach(movie => {
        const { title, poster_path, vote_average, overview } = movie;
        const movieElement = document.createElement('div');
        movieElement.classList.add('movie');
        movieElement.innerHTML = `
            <img src="${IMG_URL + poster_path}" alt="${title}">
            <div class="rating">${vote_average}</div>
            <h3>${title}</h3>
            <p>${overview.substring(0, 100)}...</p>
        `;
        moviesContainer.appendChild(movieElement);
    });
}

// Event listener for search form
searchForm.addEventListener('submit', event => {
    event.preventDefault(); 
    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
        getMovies(searchURL + '&query=' + searchTerm);
        searchInput.value = '';
    }
});

const API_KEY = new URLSearchParams({ api_key: localStorage.getItem('cineverse.tmdbApiKey') || '' }).toString();
const BASE_URL = 'https://api.themoviedb.org/3';
const API_URL = BASE_URL + '/discover/movie?sort_by=popularity.desc&' + API_KEY;
const IMG_URL = 'https://image.tmdb.org/t/p/w500';
const searchURL = BASE_URL + '/search/movie?' + API_KEY;

// Fetch movies
async function fetchMovies(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();
        displayMovies(data.results);
    } catch (error) {
        console.error('Error fetching movies:', error);
    }
}

// Display movies
function displayMovies(movies) {
    const swiperWrapper = document.querySelector('.card_slider .swiper-wrapper');
    swiperWrapper.innerHTML = ''; 

    movies.forEach(movie => {
        const movieElement = document.createElement('div');
        movieElement.classList.add('swiper-slide');
        movieElement.innerHTML = `
            <div class="movie-card">
                <img src="${IMG_URL + movie.poster_path}" alt="${movie.title}">
                <div class="movie-title">${movie.title}</div>
            </div>
        `;
        swiperWrapper.appendChild(movieElement);
    });

    
    movieSwiper.update();
}

document.getElementById('search-input').addEventListener('input', function () {
    const query = this.value.trim();
    const url = query ? searchURL + '&query=' + query : API_URL;
    fetchMovies(url);
});

fetchMovies(API_URL);

// Movie swiper
var movieSwiper = new Swiper('.card_slider', {
    slidesPerView: 1,
    spaceBetween: 20,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    loop: true,
    breakpoints: {
        280: {
            slidesPerView: 1,
            spaceBetween: 10,
        },
        320: {
            slidesPerView: 2,
            spaceBetween: 10,
        },
        510: {
            slidesPerView: 2,
            spaceBetween: 10,
        },
        758: {
            slidesPerView: 3,
            spaceBetween: 15,
        },
        900: {
            slidesPerView: 4,
            spaceBetween: 20,
        },
    },
});

var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 20,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    loop: true,
    breakpoints: {
        280: {
            slidesPerView: 1,
            spaceBetween: 10,
        },
        320: {
            slidesPerView: 2,
            spaceBetween: 10,
        },
        510: {
            slidesPerView: 2,
            spaceBetween: 10,
        },
        758: {
            slidesPerView: 3,
            spaceBetween: 15,
        },
        900: {
            slidesPerView: 4,
            spaceBetween: 20,
        },
    }
});

document.addEventListener('DOMContentLoaded', function () {
    // Get the search input and movie slider elements
    const searchInput = document.getElementById('search-input');
    const swiperWrapper = document.querySelector('.card_slider .swiper-wrapper');

    
    searchInput.addEventListener('input', function () {
        const query = searchInput.value.toLowerCase();

        
        const slides = swiperWrapper.querySelectorAll('.swiper-slide');

        slides.forEach(slide => {
            
            const title = slide.querySelector('.movie-title').textContent.toLowerCase();

            // Show or hide slides based on the search query
            if (title.includes(query)) {
                slide.style.display = ''; 
            } else {
                slide.style.display = 'none'; 
            }
        });

       
        movieSwiper.update(); 
    });
});

// Function to toggle the favorite status
function toggleFavorite(element) {
    const movieId = element.getAttribute('data-id');
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

    if (favorites.includes(movieId)) {
        // Remove from favorites
        favorites = favorites.filter(id => id !== movieId);
        element.classList.remove('active'); 
    } else {
        // Add to favorites
        favorites.push(movieId);
        element.classList.add('active'); 
    }

    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoritesPage();
}

// Function to render the favorite movies on the page
function updateFavoritesPage() {
   
}

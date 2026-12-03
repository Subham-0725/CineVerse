document.addEventListener('DOMContentLoaded', () => {
    const favoritesContainer = document.getElementById('favorites-container');
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

    const movies = {
        '1': { title: 'Deadpool & Wolverine', img: 'img/newmovie-1.jpg' },
        '2': { title: 'Dune:Part II', img: 'img/popular-movie-1.jpeg' },
        '3': { title: 'Kingdom of the Planet of the Apes', img: 'img/popular-movie-2.jpeg' },
        '4': { title: 'Ghostbusters: Frozen Empire', img: 'img/popular-movie-3.jpeg' },
        '5': { title: 'Kung Fu Panda-4', img: 'img/popular-movie-4.jpg' },
        '6': { title: 'The Fall Guy', img: 'img/popular-movie-5.jpg' },
        '7': { title: 'Furiosa: A Mad Max', img: 'img/popular-movie-6.jpeg' },
        '8': { title: 'The Civil War', img: 'img/popular-movie-7.jpeg' },
        '9': { title: 'Monkey Man', img: 'img/popular-movie-8.jpeg' },
        '10': { title: 'Spider-Man: Across the Spider-Verse', img: 'img/popular-movie-9.jpeg' },
        '11': { title: 'Challengers', img: 'img/popular-movie-10.jpeg' },
        '12': { title: 'Twisters', img: 'img/popular-movie-11.jpeg' },
        '13': { title: 'Dark Matter', img: 'web-series/web-series-1.jpeg' },
        '14': { title: 'Fallout', img: 'web-series/web-series 2.jpeg' },
        '15': { title: 'The Gentlemen', img: 'web-series/web-series 3.jpeg' },
        '16': { title: 'The Boys', img: 'web-series/web-series-4.jpeg' },
        '17': { title: 'The Walking Dead: The Ones Who Live', img: 'web-series/web-series-5.jpeg' },
        '18': { title: 'Masters of the Air', img: 'web-series/web-series-6.jpeg' },
        '19': { title: 'Mirzapur', img: 'web-series/web-series-7.jpeg' },
        '20': { title: 'Panchayat',img: 'web-series/web-series-8.jpeg' },
        '21': { title: 'Squid Game',img: 'web-series/web-series-9.jpeg' },
        '22': { title: 'Kingdom',img: 'web-series/web-series-10.jpeg' },
        '23': { title: 'All of Us Are Dead',img: 'web-series/web-series-11.jpeg' },
        '24': { title: 'Jujutsu Kaisen', img: 'Anime/anime-1.jpeg' },
        '25': { title: 'Attack On Titans', img:'Anime/anime-2.jpeg' },
        '26': { title: 'Record of Ragnarok', img:'Anime/anime-3.jpeg' },
        '27': { title: 'One Piece', img:'Anime/anime-4.jpeg' },
        '28': { title: 'Demon Slayer:Kamitsu No Yaiba', img: 'Anime/anime-5.jpeg' },
        '29': { title: 'Naruto', img:'Anime/anime-6.jpeg' },
        '30': { title: 'Death Note', img:'Anime/anime-7.jpeg' },
        '31': { title: 'Solo Leveling', img:'Anime/anime-8.jpeg' },
        '32': { title: 'Kaiju No. 8', img: 'Anime/anime-9.jpeg' },
        '33': { title: 'Black Clover', img:'Anime/anime-10.jpeg' },
        '33': { title: 'Bleach', img:'Anime/anime-11.jpeg' },
        
    
    
    };

    function renderFavorites() {
        favoritesContainer.innerHTML = '';
        favorites.forEach(id => {
            const movie = movies[id];
            if (movie) {
                const movieElement = document.createElement('div');
                movieElement.className = 'movie-box';
                movieElement.innerHTML = `
                    <img src="${movie.img}" alt="${movie.title}" class="movie-img">
                    <h2 class="movie-title">${movie.title}</h2>
                    <button onclick="removeFromFavorites('${id}')">Remove</button>
                `;
                favoritesContainer.appendChild(movieElement);
            }
        });
    }

    window.removeFromFavorites = function(id) {
        favorites = favorites.filter(movieId => movieId !== id);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        renderFavorites();
    }

    renderFavorites();
});

<h1 align="center">CineVerse</h1>

<p align="center"><strong>Discover films, web series, and anime. Save what you want to watch next.</strong></p>

<p align="center">
  <a href="#explore-cineverse">Explore CineVerse</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="#enable-live-movie-data">TMDB setup</a> ·
  <a href="#project-layout">Project layout</a>
</p>

<p align="center">
  <img src="./joker.jpg" width="900" alt="Joker artwork featured on the CineVerse home page">
</p>

## Explore CineVerse

Start with the curated carousels on the home page, open a title to read its synopsis or watch a trailer, and use the heart button to save it to Favourites. Explore and Trending draw on The Movie Database (TMDB) for live movie listings, search, and ratings.

| Page | What you'll find |
| --- | --- |
| [Home](index.html) | Browse curated carousels for trending titles, popular movies, web series, and anime. |
| [Explore](explore.html) | Search the TMDB movie catalog, filter by genre, and browse results with posters, summaries, ratings, and available videos. |
| [Trending](Trending.html) | Browse movies ranked by popularity on TMDB or search by title. |
| [Favourites](favourite.html) | View and remove titles saved using the heart buttons on the home page. The list is stored in your browser. |
| [Title details](Dune2.html) | Open an individual title page for its synopsis and trailer. |
| [Sign up / Log in](Signup.html) | Try the browser-only form demo with sample credentials. The demo stores the email and password in browser storage. |

## Run locally

1. Install Git, Git LFS, and Python 3. Git LFS downloads the oversized trailer included in the repository.
2. Clone the repository and start a static web server from the project directory.

   ```sh
   git lfs install
   git clone https://github.com/Subham-0725/CineVerse.git
   cd CineVerse
   python -m http.server 5501
   ```

3. Open [CineVerse on localhost](http://localhost:5501/). On Windows, you can use `py -m http.server 5501` if `python` is unavailable.

### Enable live movie data

The curated home catalog and title pages are available with the files in the repository. Live movie discovery and search require an internet connection and your own TMDB API key. With CineVerse open on localhost, enter this in your browser's developer console using your key and reload the page.

```js
localStorage.setItem('cineverse.tmdbApiKey', 'YOUR_TMDB_API_KEY');
```

The key and saved favourites are stored per browser and site origin. Use the same hostname and port each time to keep using your saved settings.

## Project layout

CineVerse is a static site built with **HTML, CSS, and vanilla JavaScript**. Swiper powers the carousels, and Boxicons supplies the interface icons.

| Path | Contents |
| --- | --- |
| `index.html`, `style.css`, `script.js` | Home page, carousels, search, and favourite controls. |
| `explore.html`, `Trending.html`, and their scripts | TMDB-backed browsing and search. |
| `favourite.html`, `favourite.js` | Saved titles and removal controls. |
| `Anime/`, `MVS/`, `web-series/`, `Upcoming/` | Catalog images grouped by section. |
| `Desc photo/`, `Desc Video/` | Images and trailers used by title detail pages. |

# CineVerse

Serve this directory with a local static web server and open `index.html`.

CineVerse uses TMDB for movie discovery and search. On the locally served site, open the browser developer console and enter the following with your own TMDB API key. Reload the page afterward.

```js
localStorage.setItem('cineverse.tmdbApiKey', 'YOUR_TMDB_API_KEY');
```

The browser stores the key for the current site origin. Install Git LFS before cloning if you want Git to download the large trailer automatically.

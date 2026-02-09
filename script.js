const apiUrl = "https://api.themoviedb.org/3/movie/popular?api_key=15d2ea6d0dc1d476efbca3eba2b9bbfb&page=1";

const posterBaseUrl = "https://image.tmdb.org/t/p/w300";

const movieContainer = document.getElementById("movieContainer");
const loadMovieBtn = document.getElementById("loadMovieBtn");


async function fetchMovieData() {
   
    movieContainer.innerHTML = "<p class='loading'>Loading movies...</p>";
    loadMovieBtn.disabled = true;
    loadMovieBtn.textContent = "Loading...";


    await new Promise(resolve => setTimeout(resolve, 100)); // 0.1 second delay

    
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error("Failed to fetch movie data");
        const data = await response.json();

        
        displayMovies(data.results);

        loadMovieBtn.textContent = "Reload Movies";
    } catch (error) {
        movieContainer.innerHTML = `<p class="loading">Error: ${error.message}</p>`;
        loadMovieBtn.textContent = "Reload Movies";
    } finally {
        loadMovieBtn.disabled = false;
    }
}




/**
 * Display movie cards with posters
 * @param {Array} movies
 */
function displayMovies(movies) {
    
    movieContainer.innerHTML = "";

    movies.forEach(movie => {
        const movieCard = document.createElement("div");
        movieCard.classList.add("movie-container");

        const poster = movie.poster_path
            ? posterBaseUrl + movie.poster_path
            : "";

        movieCard.innerHTML = `
            ${poster ? `<img src="${poster}" alt="${movie.title} poster">` : ""}
            <h2>${movie.title}</h2>
            <p><strong>Overview:</strong> ${movie.overview}</p>
            <p><strong>Release Date:</strong> ${movie.release_date}</p>
            <p><strong>Rating:</strong> ${movie.vote_average}</p>
        `;

        movieContainer.appendChild(movieCard);
    });
}
 


loadMovieBtn.addEventListener("click", fetchMovieData);





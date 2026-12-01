import { searchMoviesEl, getCheckedCheckboxes } from "./app.js";
import { movies } from "./data.js";
import { updateCurrentTab } from "./ui.js";

export function filterMoviesByStatus(status) {
  if (status === "all-movies") {
    return movies;
  } else {
    const moviesByStatus = movies.filter(function (movie) {
      return movie.status === status;
    });
    return moviesByStatus;
  }
}

function filterMoviesByGenre(selectedMovies, genresEls) {
  let moviesByGenres = [];
  for (let genreEl of genresEls) {
    for (let selectedMovie of selectedMovies) {
      if (selectedMovie.genres.includes(genreEl.value)) {
        if (moviesByGenres.includes(selectedMovie) != true) {
          moviesByGenres.push(selectedMovie);
        }
      }
    }
  }
  return moviesByGenres;
}

export function getFilteredMovies() {
  const selectedRating = document.querySelector(
    `select[name="rating-list"] option:checked`,
  );
  const selectedCollection = document.querySelector(
    `input[type="radio"]:checked`,
  );
  const navTab = selectedCollection.value + "-tab";
  const inputSearch = searchMoviesEl.value;
  const selectedGenres = getCheckedCheckboxes();
  updateCurrentTab(navTab);

  let filteredMovies = "";
  if (selectedGenres.length === 0) {
    filteredMovies = filterMoviesByStatus(selectedCollection.value);
  } else {
    filteredMovies = filterMoviesByGenre(
      filterMoviesByStatus(selectedCollection.value),
      selectedGenres,
    );
  }

  if (inputSearch != "") {
    filteredMovies = searchMovies(inputSearch, filteredMovies);
  }

  if (selectedRating.value != "") {
    const rating = selectedRating.value;
    const result = filteredMovies.filter(function (movie) {
      return movie.rating >= Number(rating);
    });
    filteredMovies = result;
  }
  return filteredMovies;
}

function searchMovies(input, movieArr) {
  input = input.toLowerCase();
  const searchResult = movieArr.filter(function (obj) {
    return obj.title.toLowerCase().includes(input);
  });
  return searchResult;
}

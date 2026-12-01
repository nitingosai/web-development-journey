import { genres, movies, getUniqueId } from "./data.js";
import { getFilteredMovies, filterMoviesByStatus } from "./filter.js";
import { updateCollectionRadio, controlModal } from "./ui.js";

const menuNavigation = document.getElementById("menu-nav");
export const addMovieBtn = document.getElementById("add-movie-btn");
const cancelModalBtn = document.getElementById("cancel-modal-btn");
const submitMovieBtn = document.getElementById("submit-movie-btn");
const averageRatingEl = document.getElementById("average-rating");
export const searchMoviesEl = document.getElementById("search-el");
const ratingListEl = document.getElementById("rating-list");
const refreshBtn = document.getElementById("refresh-btn");
const collectionArea = document.getElementById("collection");
const genreArea = document.getElementById("genres");
const movieContainer = document.getElementById("movie-container");

document.getElementById("add-genres").innerHTML = feedHtml("chips");
genreArea.innerHTML = feedHtml("genres");
renderMovies();

menuNavigation.addEventListener("click", updateCollectionRadio);
addMovieBtn.addEventListener("click", controlModal);
cancelModalBtn.addEventListener("click", controlModal);
submitMovieBtn.addEventListener("click", addNewMovie);
searchMoviesEl.addEventListener("input", renderMovies);
ratingListEl.addEventListener("change", renderMovies);
refreshBtn.addEventListener("click", clearFilters);
collectionArea.addEventListener("change", renderMovies);
genreArea.addEventListener("change", renderMovies);
movieContainer.addEventListener("click", handleUserAction);

function addNewMovie(e) {
  e.preventDefault();
  const genresArr = [];
  const modalForm = document.getElementById("modal-form");
  const modalData = new FormData(modalForm);
  const genreEls = document.querySelectorAll(`input[name="add-genre"]:checked`);
  for (let genreEl of genreEls) {
    genresArr.push(genreEl.value);
  }

  if (modalForm.reportValidity()) {
    if (genreEls.length != 0) {
      movies.push({
        id: getUniqueId(),
        title: modalData.get("movie-title"),
        year: modalData.get("release-year"),
        rating: Number(modalData.get("select-rating")),
        genres: genresArr,
        status: modalData.get("select-status"),
        poster: "",
        posterSubtitle: "",
      });
      modalForm.reset();
      controlModal(e);
      renderMovies();
    } else {
      document.getElementById("warn-msg-el").textContent =
        "Please select at least one genre.";
    }
  } else {
  }
}

function clearFilters() {
  document.getElementById("all-movies").checked = true;
  for (let checkbox of getCheckedCheckboxes()) {
    checkbox.checked = false;
  }
  searchMoviesEl.value = "";
  ratingListEl.value = "";
  renderMovies();
}

function handleUserAction(e) {
  const buttonName = e.target.name;
  if (!buttonName) return;
  let movieId = buttonName.slice(7, buttonName.length);
  const movieIndex = movies.findIndex((movie) => {
    return movie.id === movieId;
  });

  if (buttonName.includes("update")) {
    const currentStatus = movies[movieIndex].status;
    if (currentStatus === "watched") {
      movies[movieIndex].status = "watchlist";
    } else {
      movies[movieIndex].status = "watched";
    }
  } else if (buttonName.includes("delete")) {
    movies.splice(movieIndex, 1);
  }

  renderMovies();
}

function getAverageRatingEl() {
  let totalRating = 0;
  for (let movie of movies) {
    totalRating += movie.rating;
  }
  const averageRating = (totalRating / movies.length).toFixed(1);
  return averageRating;
}

function setData() {
  let totalWatchlistMovies = filterMoviesByStatus("watchlist").length;
  let totalWatchedMovies = filterMoviesByStatus("watched").length;
  const dashBoardBadges = document.querySelectorAll(
    "#dash-total-movies, #dash-watchlist, #dash-watched",
  );
  dashBoardBadges[0].textContent = movies.length;
  dashBoardBadges[1].textContent = totalWatchlistMovies;
  dashBoardBadges[2].textContent = totalWatchedMovies;
  averageRatingEl.textContent = getAverageRatingEl();
}

function setGenres(genres) {
  let genresHtml = "";
  for (let genre of genres) {
    genresHtml += `<span class="genres-tag border txt-sm txt-muted">${genre}</span>`;
  }
  return genresHtml;
}

function printStar(rating) {
  let stars = "";
  for (let i = 0; i < rating; i++) {
    stars += "★";
  }
  return stars;
}

function setStatus(action, val) {
  if (action === "color") {
    if (val === "watched") {
      return `<span class="txt-sm bold-sm txt-theme">${val}</span>`;
    } else {
      return `<span class="txt-sm bold-sm txt-amber">${val}</span>`;
    }
  } else if (action === "status") {
    if (val === "watchlist") {
      return "watched";
    } else {
      return "watchlist";
    }
  }
}

function feedHtml(item) {
  let itemsHtml = "";

  if (item === "chips") {
    for (let genre of genres) {
      itemsHtml += `
      <label
        for="select-${genre}"
        class="opt-container flex gap-sm txt-sm txt-muted relative"
      >
        <input
          type="checkbox"
          name="add-genre"
          id="select-${genre}"
          value="${genre}"
        />
        <span class="chip border radius-20 bg-surface p-sm">
          ${genre}
        </span>
      </label>
      `;
    }
    return itemsHtml;
  } else if (item === "genres") {
    for (let genre of genres) {
      itemsHtml += `
      <label
        for="${genre}"
        class="opt-container flex gap-sm txt-sm txt-muted relative"
        ><input
          type="checkbox"
          name="genres"
          id="${genre}"
          value="${genre}"
        />
        <span class="checkmark border-s bg-primary absulate"></span
        >${genre}</label
      >`;
    }
    return itemsHtml;
  } else if (item === "movies") {
    for (let movie of getFilteredMovies()) {
      const posterUrl = movie.poster || "./images/default-poster.jpg";
      itemsHtml += `
      <article class="movie-card border radius-10">
        <div
        style="
                background-image:
                  linear-gradient(
                    to top,
                    rgba(0, 0, 0, 0.95) 0%,
                    rgba(0, 0, 0, 0.95) 8%,
                    transparent 75%
                  ),
                  url(${posterUrl});"
         class="movie-poster p-sm flex-column sb">
          <div>
            <span class="txt-md bold-sm txt-primary">${movie.title}</span>
            <span class="mt-sm txt-sm txt-muted letter-space block">
              ${movie.posterSubtitle}
            </span>
          </div>
        </div>
        <div class="bg-surface flex-column gap-sm p-sm">
          <div class="flex sb">
            <span class="bold-sm txt-primary">${movie.title}</span>
            <span class="txt-sm txt-muted">${movie.year}</span>
          </div>
          <div class="flex gap-sm">${setGenres(movie.genres)}</div>
          <div class="mt-sm flex sb">
            <span class="txt-sm txt-muted">
              <span class="movie-rating">${printStar(movie.rating)}</span> ${movie.rating}
            </span>
            ${setStatus("color", movie.status)}
          </div>
          <div class="flex gap-sm">
            <button name="update-${movie.id}" class="border radius-10 bg-primary p-sm bold-sm txt-muted flex-1">
              Move to ${setStatus("status", movie.status)}
            </button>
            <button name="delete-${movie.id}" aria-label="Delete ${movie.title}" class="border radius-10 bg-primary p-sm txt-sm bold-sm txt-muted">
              X
            </button>
          </div>
        </div>
      </article>`;
    }
    return itemsHtml;
  }
}

export function getCheckedCheckboxes() {
  const genreEls = document.querySelectorAll(`input[type="checkbox"]:checked`);
  return genreEls;
}

export function renderMovies() {
  setData();
  movieContainer.innerHTML = feedHtml("movies");
}

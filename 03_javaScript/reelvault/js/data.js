export const genres = [
  "Action",
  "Adventure",
  "Animation",
  "Comedy",
  "Crime",
  "Drama",
  "Fantasy",
  "Mystery",
  "Music",
  "Sci-Fi",
  "Thriller",
];

const characters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
];

export const movies = [
  {
    id: "",
    title: "Interstellar",
    year: 2014,
    rating: 5,
    genres: ["Sci-Fi", "Adventure", "Drama"],
    status: "watched",
    poster: "./images/interstellar.jpg",
    posterSubtitle: "Beyond the impossible",
  },
  {
    id: "",
    title: "The Dark Knight",
    year: 2008,
    rating: 5,
    genres: ["Action", "Crime", "Drama"],
    status: "watched",
    poster: "./images/the-dark-knight.jpg",
    posterSubtitle: "Why so serious?",
  },
  {
    id: "",
    title: "Dune: Part Two",
    year: 2024,
    rating: 5,
    genres: ["Sci-Fi", "Adventure"],
    status: "watchlist",
    poster: "./images/dune-part-two.jpg",
    posterSubtitle: "The desert remembers",
  },
  {
    id: "",
    title: "Across the Spider-Verse",
    year: 2023,
    rating: 4,
    genres: ["Animation", "Action", "Adventure"],
    status: "watched",
    poster: "./images/spiderman-across-the-spiderverse.jpg",
    posterSubtitle: "Enter another dimension",
  },
  {
    id: "",
    title: "Arrival",
    year: 2016,
    rating: 4,
    genres: ["Sci-Fi", "Drama", "Mystery"],
    status: "watchlist",
    poster: "./images/arrival.jpg",
    posterSubtitle: "A language beyond words",
  },
  {
    id: "",
    title: "Whiplash",
    year: 2014,
    rating: 5,
    genres: ["Drama", "Music"],
    status: "watched",
    poster: "./images/whiplash.jpg",
    posterSubtitle: "Not quite my tempo",
  },
  {
    id: "",
    title: "Knives Out",
    year: 2019,
    rating: 4,
    genres: ["Mystery", "Comedy", "Crime"],
    status: "watchlist",
    poster: "./images/knives-out.jpg",
    posterSubtitle: "Everyone has a motive",
  },
  {
    id: "",
    title: "Blade Runner 2049",
    year: 2017,
    rating: 4,
    genres: ["Sci-Fi", "Thriller", "Drama"],
    status: "watchlist",
    poster: "./images/blade-runner-2049.jpg",
    posterSubtitle: "More human than human",
  },
];

function getRandomIndex() {
  let randomIndex = 0;
  randomIndex = Math.floor(Math.random() * characters.length);
  return randomIndex;
}

function generateId() {
  let id = "";
  for (let i = 0; i < 5; i++) {
    id += characters[getRandomIndex()];
  }
  return id;
}

export function getUniqueId() {
  let uniqueId = "";
  do {
    uniqueId = generateId();
  } while (movies.some((movie) => movie.id === uniqueId));
  return uniqueId;
}

function setIds() {
  for (let movie of movies) {
    movie.id = getUniqueId();
  }
}

setIds();

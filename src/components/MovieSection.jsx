import { useState } from "react";
import MovieCard from "./MovieCard";

export const movies = [
  {
    id: 1,
    title: "Interstellar",
    genre: "Sci-Fi",
    year: 2014,
    duration: "2h 49m",
    rating: "8.7",
    image:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=80",
    description:
      "A team of explorers travels through a mysterious wormhole in space in search of a new home for humanity.",
  },

  {
    id: 2,
    title: "The Dark Knight",
    genre: "Action",
    year: 2008,
    duration: "2h 32m",
    rating: "9.0",
    image:
      "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?auto=format&fit=crop&w=600&q=80",
    description:
      "Batman faces a dangerous criminal mastermind who pushes Gotham City into chaos.",
  },

  {
    id: 3,
    title: "Inception",
    genre: "Thriller",
    year: 2010,
    duration: "2h 28m",
    rating: "8.8",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80",
    description:
      "A skilled thief enters people's dreams to steal secrets and attempts the impossible.",
  },

  {
    id: 4,
    title: "Avatar",
    genre: "Fantasy",
    year: 2009,
    duration: "2h 42m",
    rating: "7.8",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=600&q=80",
    description:
      "A former marine discovers an extraordinary world and becomes part of a battle for its future.",
  },

  {
    id: 5,
    title: "Dune",
    genre: "Adventure",
    year: 2021,
    duration: "2h 35m",
    rating: "8.0",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80",
    description:
      "A young heir must travel to a dangerous desert planet and protect his people.",
  },

  {
    id: 6,
    title: "The Matrix",
    genre: "Sci-Fi",
    year: 1999,
    duration: "2h 16m",
    rating: "8.7",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
    description:
      "A computer hacker discovers that reality is not what it seems.",
  },

  {
    id: 7,
    title: "Oppenheimer",
    genre: "Drama",
    year: 2023,
    duration: "3h",
    rating: "8.6",
    image:
      "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?auto=format&fit=crop&w=600&q=80",
    description:
      "The story of the scientist whose work changed the course of history.",
  },

  {
    id: 8,
    title: "Gravity",
    genre: "Sci-Fi",
    year: 2013,
    duration: "1h 31m",
    rating: "7.7",
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=600&q=80",
    description:
      "Two astronauts struggle to survive after an accident leaves them stranded in space.",
  },

  // COMEDY MOVIES

  {
    id: 9,
    title: "The Mask",
    genre: "Comedy",
    year: 1994,
    duration: "1h 41m",
    rating: "7.0",
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=600&q=80",
    description:
      "A shy bank clerk discovers a magical mask that completely transforms his life.",
  },

  {
    id: 10,
    title: "Free Guy",
    genre: "Comedy",
    year: 2021,
    duration: "1h 55m",
    rating: "7.1",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80",
    description:
      "A background character in a video game discovers that he is actually the hero of his own story.",
  },

  {
    id: 11,
    title: "The Intern",
    genre: "Comedy",
    year: 2015,
    duration: "2h 1m",
    rating: "7.1",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=600&q=80",
    description:
      "A seventy-year-old intern brings experience and wisdom to a modern fashion company.",
  },

  {
    id: 12,
    title: "Central Intelligence",
    genre: "Comedy",
    year: 2016,
    duration: "1h 47m",
    rating: "6.3",
    image:
      "https://images.unsplash.com/photo-1542206395-9feb3edaa68d?auto=format&fit=crop&w=600&q=80",
    description:
      "Two old school friends reunite and find themselves caught in an unexpected adventure.",
  },

  // HORROR

  {
    id: 13,
    title: "The Conjuring",
    genre: "Horror",
    year: 2013,
    duration: "1h 52m",
    rating: "7.5",
    image:
      "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=600&q=80",
    description:
      "A family experiences terrifying supernatural events in their new home.",
  },

  {
    id: 14,
    title: "A Quiet Place",
    genre: "Horror",
    year: 2018,
    duration: "1h 30m",
    rating: "7.5",
    image:
      "https://images.unsplash.com/photo-1484820540004-14229fe36ca4?auto=format&fit=crop&w=600&q=80",
    description:
      "A family must live in silence to survive mysterious creatures that hunt by sound.",
  },
];

export default function MovieSection({
  title,
  subtitle,
  watchlist,
  toggleWatchlist,
  popular = false,
  selectedGenre = "All",
}) {
  const [search, setSearch] = useState("");

  let filteredMovies = movies.filter((movie) =>
    movie.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (selectedGenre !== "All") {
    filteredMovies = filteredMovies.filter(
      (movie) => movie.genre === selectedGenre
    );
  }

  const displayMovies = popular
    ? filteredMovies.slice(0, 8)
    : filteredMovies.slice(0, 8);

  return (
    <section
      className="movie-section"
      id={popular ? "popular" : "trending"}
    >

      <div className="movie-section-header">

        <div>

          <p>
            {selectedGenre === "All"
              ? subtitle
              : "GENRE"}
          </p>

          <h2>
            {selectedGenre === "All"
              ? title
              : `${selectedGenre} Movies`}
          </h2>

          {selectedGenre !== "All" && (
            <button
              className="clear-genre"
              onClick={() => window.location.reload()}
            >
              ← Show All Movies
            </button>
          )}

        </div>

        <div className="movie-search">

          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <span>🔍</span>

        </div>

      </div>

      <div className="movie-grid">

        {displayMovies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            watchlist={watchlist}
            toggleWatchlist={toggleWatchlist}
          />
        ))}

      </div>

      {displayMovies.length === 0 && (
        <div className="empty-movies">
          <h3>No movies found 🎬</h3>
          <p>
            Try another genre or search.
          </p>
        </div>
      )}

    </section>
  );
}
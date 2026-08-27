import { useState } from "react";

export default function MovieCard({
  movie,
  watchlist,
  toggleWatchlist,
}) {
  const [detailsOpen, setDetailsOpen] = useState(false);

  const isSaved = watchlist.some(
    (item) => item.id === movie.id
  );

  return (
    <>
      <div className="movie-card">

        <div className="movie-poster">

          <img
            src={movie.image}
            alt={movie.title}
          />

          <button
            className={`movie-heart ${
              isSaved ? "saved" : ""
            }`}
            onClick={() => toggleWatchlist(movie)}
          >
            {isSaved ? "♥" : "♡"}
          </button>

          <div className="movie-rating">
            ⭐ {movie.rating}
          </div>

          <div className="poster-overlay">

            <button
              className="play-movie"
              onClick={() => setDetailsOpen(true)}
            >
              ▶
            </button>

          </div>

        </div>

        <div className="movie-info">

          <span>
            {movie.genre}
          </span>

          <h3>
            {movie.title}
          </h3>

          <div className="movie-details">

            <small>
              {movie.year}
            </small>

            <small>
              {movie.duration}
            </small>

          </div>

        </div>

      </div>

      {detailsOpen && (
        <div
          className="movie-modal-overlay"
          onClick={() => setDetailsOpen(false)}
        >

          <div
            className="movie-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={() => setDetailsOpen(false)}
            >
              ✕
            </button>

            <img
              src={movie.image}
              alt={movie.title}
            />

            <div className="modal-content">

              <span>{movie.genre}</span>

              <h2>{movie.title}</h2>

              <div className="modal-meta">
                ⭐ {movie.rating} &nbsp; • &nbsp;
                {movie.year} &nbsp; • &nbsp;
                {movie.duration}
              </div>

              <p>
                {movie.description}
              </p>

              <div className="modal-buttons">

                <button className="watch-button">
                  ▶ Watch Trailer
                </button>

                <button
                  className="list-button"
                  onClick={() => toggleWatchlist(movie)}
                >
                  {isSaved
                    ? "♥ Remove"
                    : "+ My List"}
                </button>

              </div>

            </div>

          </div>

        </div>
      )}

    </>
  );
}
import { useState } from "react";

export default function Hero() {
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <>
      <section className="movie-hero" id="home">
        <div className="hero-content">

          <p className="hero-tag">
            #1 MOVIE STREAMING PLATFORM
          </p>

          <h1>
            Watch the world's
            <br />
            <span>best movies.</span>
          </h1>

          <p className="hero-description">
            Discover thousands of movies, explore new stories
            and find your next favorite film.
          </p>

          <div className="hero-meta">
            <span>⭐ 9.2</span>
            <span>2026</span>
            <span>2h 28m</span>
            <span>Action</span>
          </div>

          <div className="hero-buttons">

            {/* WATCH TRAILER */}
            <button
              className="watch-button"
              onClick={() => setTrailerOpen(true)}
            >
              ▶ Watch Trailer
            </button>

            {/* MY LIST */}
            <button
              className={`list-button ${saved ? "saved-list" : ""}`}
              onClick={() => setSaved(!saved)}
            >
              {saved ? "♥ Added to My List" : "+ My List"}
            </button>

          </div>

        </div>

        <div className="hero-bottom">

          <div>
            <strong>10K+</strong>
            <span>Movies</span>
          </div>

          <div>
            <strong>4K</strong>
            <span>Quality</span>
          </div>

          <div>
            <strong>50K+</strong>
            <span>Members</span>
          </div>

        </div>
      </section>

      {/* TRAILER MODAL */}

      {trailerOpen && (
        <div
          className="trailer-overlay"
          onClick={() => setTrailerOpen(false)}
        >

          <div
            className="trailer-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="trailer-close"
              onClick={() => setTrailerOpen(false)}
            >
              ✕
            </button>

            <div className="trailer-screen">

              <div className="trailer-play">
                ▶
              </div>

              <h2>
                Movie Trailer
              </h2>

              <p>
                The trailer will play here.
              </p>

            </div>

          </div>

        </div>
      )}
    </>
  );
}
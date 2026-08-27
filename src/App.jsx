import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MovieSection from "./components/MovieSection";
import Genres from "./components/Genres";
import Reviews from "./components/Reviews";
import LoginModal from "./components/LoginModal";
import Footer from "./components/Footer";

import "./App.css";

function App() {

  const [loginOpen, setLoginOpen] = useState(false);

  const [watchlist, setWatchlist] = useState([]);

  const [selectedGenre, setSelectedGenre] = useState("All");

  const toggleWatchlist = (movie) => {

    setWatchlist((current) => {

      const exists = current.some(
        (item) => item.id === movie.id
      );

      if (exists) {
        return current.filter(
          (item) => item.id !== movie.id
        );
      }

      return [...current, movie];
    });
  };

  const handleGenreSelect = (genre) => {

    setSelectedGenre(genre);

    setTimeout(() => {
      document
        .getElementById("trending")
        ?.scrollIntoView({
          behavior: "smooth",
        });
    }, 100);
  };

  return (
    <>
      <Navbar
        watchlistCount={watchlist.length}
        onLogin={() => setLoginOpen(true)}
      />

      <main>

        <Hero />

        <MovieSection
          title="Trending Now"
          subtitle="TRENDING"
          watchlist={watchlist}
          toggleWatchlist={toggleWatchlist}
          selectedGenre={selectedGenre}
        />

        <Genres
          onGenreSelect={handleGenreSelect}
        />

        <MovieSection
          title="Popular Movies"
          subtitle="POPULAR"
          watchlist={watchlist}
          toggleWatchlist={toggleWatchlist}
          popular
          selectedGenre={selectedGenre}
        />

        <Reviews />

      </main>

      <Footer />

      {loginOpen && (
        <LoginModal
          onClose={() => setLoginOpen(false)}
        />
      )}
    </>
  );
}

export default App;
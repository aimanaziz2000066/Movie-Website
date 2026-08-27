export default function Footer() {
  return (
    <footer className="cine-footer">

      <div className="footer-top">

        <div className="footer-brand">

          <h2>
            Cine<span>Flix</span>
          </h2>

          <p>
            Your destination for discovering amazing
            movies and unforgettable stories.
          </p>

        </div>

        <div>

          <h3>Explore</h3>

          <a href="#home">Home</a>
          <a href="#trending">Trending</a>
          <a href="#genres">Genres</a>
          <a href="#reviews">Reviews</a>

        </div>

        <div>

          <h3>Support</h3>

          <a href="#">Help Center</a>
          <a href="#">Contact</a>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>

        </div>

        <div>

          <h3>Follow</h3>

          <div className="footer-socials">
            <button>f</button>
            <button>𝕏</button>
            <button>◎</button>
          </div>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 CineFlix. All rights reserved.
        </p>

        <p>
          Made for movie lovers 🎬
        </p>

      </div>

    </footer>
  );
}
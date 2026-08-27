const genres = [
  {
    icon: "💥",
    name: "Action",
    count: "420 Movies",
  },
  {
    icon: "🚀",
    name: "Sci-Fi",
    count: "210 Movies",
  },
  {
    icon: "😂",
    name: "Comedy",
    count: "350 Movies",
  },
  {
    icon: "❤️",
    name: "Romance",
    count: "280 Movies",
  },
  {
    icon: "👻",
    name: "Horror",
    count: "190 Movies",
  },
  {
    icon: "🕵️",
    name: "Thriller",
    count: "250 Movies",
  },
];

export default function Genres({ onGenreSelect }) {
  return (
    <section className="genres-section" id="genres">

      <div className="movie-section-header">
        <div>
          <p>EXPLORE</p>

          <h2>
            Browse by <span>genre</span>
          </h2>
        </div>
      </div>

      <div className="genre-grid">

        {genres.map((genre, index) => (
          <button
            className="genre-card"
            key={index}
            onClick={() => onGenreSelect(genre.name)}
          >

            <div className="genre-icon">
              {genre.icon}
            </div>

            <div>
              <h3>{genre.name}</h3>

              <p>{genre.count}</p>
            </div>

            <span>→</span>

          </button>
        ))}

      </div>

    </section>
  );
}
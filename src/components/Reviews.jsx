const reviews = [
  {
    name: "Aiman",
    text:
      "CineFlix has an amazing collection. The interface is clean and finding movies is super easy.",
  },

  {
    name: "Sarah",
    text:
      "I love the dark cinematic design. My watchlist feature is definitely my favorite.",
  },

  {
    name: "Daniel",
    text:
      "Great movie collection and really smooth experience. I can always find something interesting.",
  },
];

export default function Reviews() {
  return (
    <section className="reviews-section" id="reviews">

      <div className="movie-section-header">

        <div>
          <p>COMMUNITY</p>

          <h2>
            What viewers <span>say</span>
          </h2>
        </div>

      </div>

      <div className="reviews-grid">

        {reviews.map((review, index) => (

          <div
            className="review-card"
            key={index}
          >

            <div className="review-stars">
              ★★★★★
            </div>

            <p>
              "{review.text}"
            </p>

            <div className="review-user">

              <div>
                {review.name.charAt(0)}
              </div>

              <strong>
                {review.name}
              </strong>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}
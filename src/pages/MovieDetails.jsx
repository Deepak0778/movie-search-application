import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./home.css";

function MovieDetails() {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=8a40b7c2&i=${encodeURIComponent(imdbID)}&plot=full`
        );
        const result = await response.json();

        if (result.Response === "False") {
          setError(result.Error || "Movie details unavailable");
          return;
        }

        setMovie(result);
      } catch (err) {
        setError(`Failed to fetch movie details: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [imdbID]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">Loading movie details...</p>
      </div>
    );
  }

  if (error) return <h2 className="error-msg">{error}</h2>;

  return (
    <div className="details-container">
      <div className="details-card">
        <img
          className="details-poster"
          src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
          alt={movie.Title}
        />
        <div className="details-content">
          <h1>{movie.Title}</h1>
          <p className="details-meta">
            {movie.Year} • {movie.Rated} • {movie.Runtime}
          </p>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p><strong>IMDb Rating:</strong> {movie.imdbRating}</p>
          <p className="details-plot">{movie.Plot}</p>
          <Link className="back-btn" to="/home">← Back to results</Link>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;

import React, { useEffect, useState } from 'react';
import { fetchMovie, submitReview } from '../actions/movieActions';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

const MovieDetail = () => {
  const dispatch = useDispatch();
  const { movieId } = useParams();
  const selectedMovie = useSelector(state => state.movie.selectedMovie);
  const username = useSelector(state => state.auth.username);

  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (movieId) {
      dispatch(fetchMovie(movieId));
    }
  }, [dispatch, movieId]);

  if (!selectedMovie) return <div style={{ padding: 20 }}>Loading...</div>;

  const handleSubmitReview = () => {
    dispatch(submitReview({
      movieId: selectedMovie._id,
      username: username,
      review: review,
      rating: parseInt(rating)
    })).then(() => {
      setSubmitted(true);
      setReview('');
      setRating(5);
      // Fetch movie again to show new review
      setTimeout(() => {
        dispatch(fetchMovie(movieId));
      }, 500);
    });
  };

  return (
    <div style={{ padding: 20, maxWidth: 800, margin: '0 auto' }}>
      {/* Movie Info */}
      <div style={{ display: 'flex', gap: 20, marginBottom: 30 }}>
        <img
          src={selectedMovie.imageUrl || 'https://via.placeholder.com/200x300'}
          alt={selectedMovie.title}
          style={{ width: 200, height: 300, objectFit: 'cover', borderRadius: 8 }}
        />
        <div>
          <h2>{selectedMovie.title}</h2>
          <p><strong>Genre:</strong> {selectedMovie.genre}</p>
          <p><strong>Release Year:</strong> {selectedMovie.releaseDate}</p>
          <p><strong>Average Rating:</strong> ⭐ {selectedMovie.avgRating ? selectedMovie.avgRating.toFixed(1) : 'No ratings'} / 5</p>
          <h4>Actors:</h4>
          <ul>
            {selectedMovie.actors && selectedMovie.actors.map((actor, i) => (
              <li key={i}>{actor.actorName} as {actor.characterName}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Reviews Table */}
      <h3>Reviews</h3>
      {selectedMovie.movieReviews && selectedMovie.movieReviews.length > 0 ? (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 30 }}>
          <thead>
            <tr style={{ background: '#f0f0f0' }}>
              <th style={{ padding: 10, border: '1px solid #ddd', textAlign: 'left' }}>Username</th>
              <th style={{ padding: 10, border: '1px solid #ddd', textAlign: 'left' }}>Rating</th>
              <th style={{ padding: 10, border: '1px solid #ddd', textAlign: 'left' }}>Review</th>
            </tr>
          </thead>
          <tbody>
            {selectedMovie.movieReviews.map((r, i) => (
              <tr key={i}>
                <td style={{ padding: 10, border: '1px solid #ddd' }}>{r.username}</td>
                <td style={{ padding: 10, border: '1px solid #ddd' }}>⭐ {r.rating}</td>
                <td style={{ padding: 10, border: '1px solid #ddd' }}>{r.review}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No reviews yet!</p>
      )}

      {/* Submit Review */}
      <h3>Submit a Review</h3>
      {submitted && <p style={{ color: 'green' }}>✅ Review submitted successfully!</p>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 400 }}>
        <label>Rating (1-5):</label>
        <select value={rating} onChange={e => setRating(e.target.value)}
          style={{ padding: 8, fontSize: 16 }}>
          <option value={1}>1 ⭐</option>
          <option value={2}>2 ⭐⭐</option>
          <option value={3}>3 ⭐⭐⭐</option>
          <option value={4}>4 ⭐⭐⭐⭐</option>
          <option value={5}>5 ⭐⭐⭐⭐⭐</option>
        </select>
        <label>Review:</label>
        <textarea
          value={review}
          onChange={e => setReview(e.target.value)}
          rows={4}
          style={{ padding: 8, fontSize: 16 }}
          placeholder="Write your review here..."
        />
        <button onClick={handleSubmitReview}
          style={{ padding: '10px 20px', background: '#007bff', color: '#fff', border: 'none', cursor: 'pointer', borderRadius: 4 }}>
          Submit Review
        </button>
      </div>
    </div>
  );
};

export default MovieDetail;
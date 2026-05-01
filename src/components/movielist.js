import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import * as movieActions from '../actions/movieActions';
import { useNavigate } from 'react-router-dom';

function MovieList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const movies = useSelector(state => state.movie.movies);

  useEffect(() => {
    dispatch(movieActions.fetchMovies());
  }, [dispatch]);

  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ textAlign: 'center' }}>Top Rated Movies</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 20 }}>
        {movies && movies.map(movie => (
          <div key={movie._id}
            onClick={() => navigate(`/movie/${movie.title}`)}
            style={{
              width: 200, cursor: 'pointer', border: '1px solid #ccc',
              borderRadius: 8, overflow: 'hidden',
              boxShadow: '2px 2px 8px rgba(0,0,0,0.2)'
            }}>
            <img
              src={movie.imageUrl || 'https://via.placeholder.com/200x300'}
              alt={movie.title}
              style={{ width: '100%', height: 280, objectFit: 'cover' }}
            />
            <div style={{ padding: 10 }}>
              <h4 style={{ margin: '5px 0' }}>{movie.title}</h4>
              <p style={{ margin: '3px 0' }}>
                ⭐ {movie.avgRating > 0 ? movie.avgRating.toFixed(1) : movie.movieReviews && movie.movieReviews.length > 0 ? '5.0' : 'No ratings'}
              </p>
              <p style={{ margin: '3px 0', color: '#666' }}>{movie.releaseDate}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieList;
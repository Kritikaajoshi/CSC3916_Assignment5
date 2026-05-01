import actionTypes from '../constants/actionTypes';

const env = process.env;

function getToken() {
  return localStorage.getItem('token');
}

export function fetchMovies() {
  return dispatch => {
    const token = getToken();
    return fetch(`${env.REACT_APP_API_URL}/movies`, {
      method: 'GET',
      headers: {
        'Authorization': token,
        'Content-Type': 'application/json'
      }
    })
    .then(res => res.json())
    .then(data => {
      dispatch({ type: actionTypes.FETCH_MOVIES, movies: data });
    })
    .catch(err => console.log(err));
  };
}

export function fetchMovie(title) {
  return dispatch => {
    const token = getToken();
    return fetch(`${env.REACT_APP_API_URL}/movies/${title}?reviews=true`, {
      method: 'GET',
      headers: {
        'Authorization': token,
        'Content-Type': 'application/json'
      }
    })
    .then(res => res.json())
    .then(data => {
      dispatch({ type: actionTypes.FETCH_MOVIE, selectedMovie: data });
    })
    .catch(err => console.log(err));
  };
}

export function submitReview(reviewData) {
  return dispatch => {
    const token = getToken();
    return fetch(`${env.REACT_APP_API_URL}/reviews`, {
      method: 'POST',
      headers: {
        'Authorization': token,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(reviewData)
    })
    .then(res => res.json())
    .then(data => {
      dispatch({ type: actionTypes.SUBMIT_REVIEW, data });
    })
    .catch(err => console.log(err));
  };
}
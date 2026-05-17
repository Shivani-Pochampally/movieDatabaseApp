const API_KEY = 'c81c76fd3aae8533210b6628b3da8104'

const BASE_URL = 'https://api.themoviedb.org/3'

export const getPopularMovies = async page => {
  const response = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`,
  )

  return response.json()
}

export const getTopRatedMovies = async page => {
  const response = await fetch(
    `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`,
  )

  return response.json()
}

export const getUpcomingMovies = async page => {
  const response = await fetch(
    `${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=en-US&page=${page}`,
  )

  return response.json()
}

export const getMovieDetails = async id => {
  const response = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`,
  )

  return response.json()
}

export const getMovieCast = async id => {
  const response = await fetch(
    `${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}&language=en-US`,
  )

  return response.json()
}

export const searchMovies = async (query, page) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=${page}`,
  )

  return response.json()
}

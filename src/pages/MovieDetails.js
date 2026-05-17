import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'

import CastCard from '../components/CastCard'

import {getMovieDetails, getMovieCast} from '../services/api'

const MovieDetails = () => {
  const {id} = useParams()

  const [movie, setMovie] = useState({})
  const [cast, setCast] = useState([])

  const fetchMovieDetails = async () => {
    const data = await getMovieDetails(id)

    setMovie(data)
  }

  const fetchMovieCast = async () => {
    const data = await getMovieCast(id)

    setCast(data.cast)
  }

  useEffect(() => {
    fetchMovieDetails()
    fetchMovieCast()
  }, [])

  return (
    <div className="details-container">
      <div className="movie-details">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="details-image"
        />

        <div>
          <h1>{movie.title}</h1>

          <p>{movie.vote_average}</p>

          <p>{movie.runtime} mins</p>

          <p>
            {movie.genres && movie.genres.map(each => each.name).join(', ')}
          </p>

          <p>{movie.release_date}</p>

          <p>{movie.overview}</p>
        </div>
      </div>

      <h1>Cast Details</h1>

      <div className="movies-grid">
        {cast.map(each => (
          <CastCard key={each.id} cast={each} />
        ))}
      </div>
    </div>
  )
}

export default MovieDetails

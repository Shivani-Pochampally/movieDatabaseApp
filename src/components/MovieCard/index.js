import {Link} from 'react-router-dom'

const MovieCard = props => {
  const {movieData} = props

  const {id, title, posterPath, voteAverage} = movieData

  return (
    <div>
      <img src={posterPath} alt={title} />

      <h1>{title}</h1>

      <p>{voteAverage}</p>

      <Link to={`/movie/${id}`}>
        <button type='button'>View Details</button>
      </Link>
    </div>
  )
}

export default MovieCard

import {Component} from 'react'

import Navbar from '../Navbar'
import CastCard from '../CastCard'

const apiKey = 'c81c76fd3aae8533210b6628b3da8104'

class MovieDetails extends Component {
  state = {
    movieData: {},
    castList: [],
  }

  componentDidMount() {
    this.getMovieDetails()
    this.getMovieCast()
  }

  getMovieDetails = async () => {
    const {match} = this.props

    const {id} = match.params

    const apiUrl = `https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}&language=en-US`

    const response = await fetch(apiUrl)

    const data = await response.json()

    const updatedData = {
      title: data.title,
      posterPath: `https://image.tmdb.org/t/p/w500${data.poster_path}`,
      voteAverage: data.vote_average,
      runtime: data.runtime,
      genres: data.genres,
      releaseDate: data.release_date,
      overview: data.overview,
    }

    this.setState({movieData: updatedData})
  }

  getMovieCast = async () => {
    const {match} = this.props

    const {id} = match.params

    const apiUrl = `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${apiKey}&language=en-US`

    const response = await fetch(apiUrl)

    const data = await response.json()

    const updatedCast = data.cast.map(eachCast => ({
      id: eachCast.id,
      originalName: eachCast.original_name,
      profilePath: `https://image.tmdb.org/t/p/w500${eachCast.profile_path}`,
      character: eachCast.character,
    }))

    this.setState({castList: updatedCast})
  }

  render() {
    const {movieData, castList} = this.state

    return (
      <>
        <Navbar />

        <div>
          <img src={movieData.posterPath} alt={movieData.title} />

          <h1>{movieData.title}</h1>

          <p>{movieData.voteAverage}</p>

          <p>{movieData.runtime}</p>

          <p>
            {movieData.genres &&
              movieData.genres.map(each => each.name).join(', ')}
          </p>

          <p>{movieData.releaseDate}</p>

          <p>{movieData.overview}</p>
        </div>

        <h1>Cast Details</h1>

        <div>
          {castList.map(eachCast => (
            <CastCard key={eachCast.id} castData={eachCast} />
          ))}
        </div>
      </>
    )
  }
}

export default MovieDetails

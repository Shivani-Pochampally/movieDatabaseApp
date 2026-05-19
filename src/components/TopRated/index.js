import {Component} from 'react'

import Navbar from '../Navbar'
import MovieCard from '../MovieCard'
import Pagination from '../Pagination'

const apiKey = 'c81c76fd3aae8533210b6628b3da8104'

class TopRated extends Component {
  state = {
    moviesList: [],
    page: 1,
  }

  componentDidMount() {
    this.getMovies()
  }

  getMovies = async () => {
    const {page} = this.state

    const apiUrl = `https://api.themoviedb.org/3/movie/top_rated?api_key=${apiKey}&language=en-US&page=${page}`

    const response = await fetch(apiUrl)

    const data = await response.json()

    const updatedData = data.results.map(eachMovie => ({
      id: eachMovie.id,
      title: eachMovie.title,
      posterPath: `https://image.tmdb.org/t/p/w500${eachMovie.poster_path}`,
      voteAverage: eachMovie.vote_average,
    }))

    this.setState({moviesList: updatedData})
  }

  onNextPage = () => {
    this.setState(
      prevState => ({
        page: prevState.page + 1,
      }),
      this.getMovies,
    )
  }

  onPrevPage = () => {
    this.setState(
      prevState => ({
        page: prevState.page > 1 ? prevState.page - 1 : 1,
      }),
      this.getMovies,
    )
  }

  render() {
    const {moviesList, page} = this.state

    return (
      <>
        <Navbar />

        <div>
          {moviesList.map(eachMovie => (
            <MovieCard key={eachMovie.id} movieData={eachMovie} />
          ))}
        </div>

        <Pagination
          page={page}
          onNextPage={this.onNextPage}
          onPrevPage={this.onPrevPage}
        />
      </>
    )
  }
}

export default TopRated

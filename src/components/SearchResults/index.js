import {Component} from 'react'

import Navbar from '../Navbar'
import MovieCard from '../MovieCard'
import Pagination from '../Pagination'

const apiKey = 'c81c76fd3aae8533210b6628b3da8104'

class SearchResults extends Component {
  state = {
    moviesList: [],
    page: 1,
  }

  componentDidMount() {
    this.getMovies()
  }

  componentDidUpdate(prevProps, prevState) {
    const {page} = this.state

    const {location} = this.props

    if (prevState.page !== page) {
      this.getMovies()
    }

    if (prevProps.location.search !== location.search) {
      this.getMovies()
    }
  }

  getMovies = async () => {
    const {location} = this.props

    const searchParams = new URLSearchParams(location.search)

    const movieName = searchParams.get('search')

    const {page} = this.state

    const apiUrl = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&language=en-US&query=${movieName}&page=${page}`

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
    this.setState(prevState => ({
      page: prevState.page + 1,
    }))
  }

  onPrevPage = () => {
    this.setState(prevState => ({
      page: prevState.page > 1 ? prevState.page - 1 : 1,
    }))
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

export default SearchResults

import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'

import MovieCard from '../components/MovieCard'
import Pagination from '../components/Pagination'

import {searchMovies} from '../services/api'

const SearchResults = () => {
  const {query} = useParams()

  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)

  const fetchMovies = async () => {
    const data = await searchMovies(query, page)

    setMovies(data.results)
  }

  useEffect(() => {
    fetchMovies()
  }, [query, page])

  return (
    <div className="page-container">
      <div className="movies-grid">
        {movies.map(each => (
          <MovieCard key={each.id} movie={each} />
        ))}
      </div>

      <Pagination page={page} setPage={setPage} />
    </div>
  )
}

export default SearchResults

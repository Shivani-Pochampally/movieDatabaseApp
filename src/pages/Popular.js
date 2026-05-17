import {useEffect, useState} from 'react'

import MovieCard from '../components/MovieCard'
import Pagination from '../components/Pagination'

import {getPopularMovies} from '../services/api'

const Popular = () => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)

  const fetchMovies = async () => {
    const data = await getPopularMovies(page)

    setMovies(data.results)
  }

  useEffect(() => {
    fetchMovies()
  }, [page])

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

export default Popular

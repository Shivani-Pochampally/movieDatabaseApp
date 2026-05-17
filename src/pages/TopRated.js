import {useEffect, useState} from 'react'

import MovieCard from '../components/MovieCard'
import Pagination from '../components/Pagination'

import {getTopRatedMovies} from '../services/api'

const TopRated = () => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)

  const fetchMovies = async () => {
    const data = await getTopRatedMovies(page)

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

export default TopRated

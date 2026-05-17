import {Link, useNavigate} from 'react-router-dom'
import {useState} from 'react'

const Navbar = () => {
  const [search, setSearch] = useState('')

  const navigate = useNavigate()

  const onSearchMovies = () => {
    if (search !== '') {
      navigate(`/search/${search}`)
    }
  }

  return (
    <nav className="navbar">
      <h1>movieDB</h1>

      <div className="nav-links">
        <Link to="/">
          <h1>Popular</h1>
        </Link>

        <Link to="/top-rated">
          <h1>Top Rated</h1>
        </Link>

        <Link to="/upcoming">
          <h1>Upcoming</h1>
        </Link>
      </div>

      <div className="search-box">
        <input
          type="search"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <button type="button" onClick={onSearchMovies}>
          Search
        </button>
      </div>
    </nav>
  )
}

export default Navbar

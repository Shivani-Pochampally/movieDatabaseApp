import {Component} from 'react'

import {Link, withRouter} from 'react-router-dom'

class Navbar extends Component {
  state = {
    searchInput: '',
  }

  onChangeSearch = event => {
    this.setState({searchInput: event.target.value})
  }

  onSearchMovies = () => {
    const {history} = this.props

    const {searchInput} = this.state

    history.push(`/search?search=${searchInput}`)
  }

  render() {
    const {searchInput} = this.state

    return (
      <nav>
        <h1>movieDB</h1>

        <Link to='/'>
          <h1>Popular</h1>
        </Link>

        <Link to='/top-rated'>
          <h1>Top Rated</h1>
        </Link>

        <Link to='/upcoming'>
          <h1>Upcoming</h1>
        </Link>

        <input type='text' value={searchInput} onChange={this.onChangeSearch} />

        <button type='button' onClick={this.onSearchMovies}>
          Search
        </button>
      </nav>
    )
  }
}

export default withRouter(Navbar)

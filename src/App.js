import {BrowserRouter, Routes, Route} from 'react-router-dom'

import Navbar from './components/Navbar'

import Popular from './pages/Popular'
import TopRated from './pages/TopRated'
import Upcoming from './pages/Upcoming'
import MovieDetails from './pages/MovieDetails'
import SearchResults from './pages/SearchResults'

import './App.css'

const App = () => (
  <BrowserRouter>
    <Navbar />

    <Routes>
      <Route path="/" element={<Popular />} />

      <Route path="/top-rated" element={<TopRated />} />

      <Route path="/upcoming" element={<Upcoming />} />

      <Route path="/movie/:id" element={<MovieDetails />} />

      <Route path="/search/:query" element={<SearchResults />} />
    </Routes>
  </BrowserRouter>
)

export default App

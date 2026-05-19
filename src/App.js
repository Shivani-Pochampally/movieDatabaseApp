import {BrowserRouter, Route, Switch} from 'react-router-dom'

import Popular from './components/Popular'
import TopRated from './components/TopRated'
import Upcoming from './components/Upcoming'
import SearchResults from './components/SearchResults'
import MovieDetails from './components/MovieDetails'

const App = () => (
  <BrowserRouter>
    <Switch>
      <Route exact path="/" component={Popular} />

      <Route exact path="/top-rated" component={TopRated} />

      <Route exact path="/upcoming" component={Upcoming} />

      <Route exact path="/search" component={SearchResults} />

      <Route exact path="/movie/:id" component={MovieDetails} />
    </Switch>
  </BrowserRouter>
)

export default App

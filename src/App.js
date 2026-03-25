import {Switch, Route} from 'react-router-dom'
import Login from './components/Login'
import HomeRoute from './components/HomeRoute'
import Jobs from './components/Jobs'
import JobItemDetails from './components/JobItemDetails'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import Profile from './components/Profile'

import './App.css'

const App = () => (
  <Switch>
    <Route exact path="/login" component={Login} />
    <ProtectedRoute exact path="/" component={HomeRoute} />
    <ProtectedRoute exact path="/jobs" component={Jobs} />
    <ProtectedRoute exact path="/jobs/:id" component={JobItemDetails} />
    <ProtectedRoute exact path="/profile" component={Profile} />
    <Route path="/not-found" component={NotFound} />
  </Switch>
)

export default App

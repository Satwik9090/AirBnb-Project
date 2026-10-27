import {Routes, Route} from 'react-router-dom'
import Login from './components/Login'
import Home from './components/Home'
import './App.css'

const App = () => {
  return (
    <>
      <Routes>
        <Route exact path="/login" component={Login} />
        <Route exact path="/" component={Home} />
      </Routes>
    </>
  )
}

export default App

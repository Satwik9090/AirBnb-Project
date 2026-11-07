import {Routes, Route, BrowserRouter} from 'react-router-dom'
import Login from './components/Login'
import Home from './components/Home'
import ListingItemDetails from './components/ListingItemDetails'
import './App.css'
  
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route exact path="/login" element={<Login />} />
        <Route exact path="/" element={<Home />} />
        <Route exact path="/listing/:id" element={<ListingItemDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

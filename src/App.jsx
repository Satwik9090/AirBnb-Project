import { Routes, Route, BrowserRouter } from 'react-router-dom';

import Login from './components/Login';
import Home from './components/Home';
import ListingItemDetails from './components/ListingItemDetails';
import MyListingDashboard from './components/MyListingDashboard';
import ProtectedRoute from './components/ProtectedRoute';

import './App.css';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/login' element={<Login />} />

        <Route
          path='/'
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path='/listing/:id'
          element={
            <ProtectedRoute>
              <ListingItemDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path='/my-listings'
          element={
            <ProtectedRoute>
              <MyListingDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

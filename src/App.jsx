import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { RecipeProvider } from './context/RecipeContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RecipeDetail from './pages/RecipeDetail';
import Favorites from './pages/Favorites';

function App() {
  return (
    <RecipeProvider>
      <Router>
        <div className="min-h-screen bg-orange-50 font-sans text-gray-900">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/receta/:id" element={<RecipeDetail />} />
            <Route path="/favoritos" element={<Favorites />} />
          </Routes>
        </div>
      </Router>
    </RecipeProvider>
  );
}
export default App;
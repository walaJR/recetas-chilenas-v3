import React from 'react';
import { Link } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';

const Navbar = () => {
  const { savedRecipes } = useRecipes();
  return (
    <nav className="bg-red-700 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold flex items-center gap-2">
           walaJR Recetas | Cocina Chilena
        </Link>
        <div className="flex gap-4 items-center">
          <Link to="/" className="hover:text-red-200 transition font-medium">Recetas</Link>
          <Link to="/favoritos" className="bg-white text-red-700 px-4 py-2 rounded-full font-bold hover:bg-gray-100 transition flex items-center gap-2">
            Favoritos
            {savedRecipes.length > 0 && <span className="bg-red-700 text-white text-xs px-2 py-0.5 rounded-full">{savedRecipes.length}</span>}
          </Link>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
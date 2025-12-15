import React from 'react';
import { Link } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';

const Favorites = () => {
  const { savedRecipes, toggleFavorite } = useRecipes();

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Mis Recetas Guardadas</h1>
      {savedRecipes.length === 0 ? (
        <div className="bg-white p-10 rounded-xl shadow text-center">
          <p className="text-gray-500 mb-4">Aún no has guardado recetas.</p>
          <Link to="/" className="text-red-700 font-bold hover:underline">Ir a buscar platos chilenos</Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {savedRecipes.map(recipe => (
            <div key={recipe.id} className="bg-white p-4 rounded-lg shadow flex justify-between items-center border-l-4 border-red-600">
              <div className="flex items-center gap-4">
                 <img src={recipe.image} className="w-16 h-16 rounded object-cover" alt="" />
                 <div>
                   <h3 className="font-bold text-lg">{recipe.title}</h3>
                   <p className="text-sm text-gray-500">{recipe.category}</p>
                 </div>
              </div>
              <button onClick={() => toggleFavorite(recipe)} className="text-red-500 font-semibold hover:text-red-700">Eliminar</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default Favorites;
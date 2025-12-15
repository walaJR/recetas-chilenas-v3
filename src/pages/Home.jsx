import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';

const Home = () => {
  const { recipes, loading } = useRecipes();
  const [filter, setFilter] = useState("Todos");

  if (loading) return <div className="text-center p-10 mt-10">Cargando nuestras mejores recetas...</div>;

  const categories = ["Todos", ...new Set(recipes.map(r => r.category))];
  const filtered = filter === "Todos" ? recipes : recipes.filter(r => r.category === filter);

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Recetas Tradicionales</h1>
        <select onChange={(e) => setFilter(e.target.value)} className="p-2 border rounded-lg bg-white shadow-sm">
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map(recipe => (
          <div key={recipe.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300 border border-gray-100">
            <img src={recipe.image} alt={recipe.title} className="w-full h-48 object-cover" />
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <span className={`text-xs px-2 py-1 rounded font-bold uppercase ${recipe.difficulty === 'Fácil' ? 'bg-green-100 text-green-700' : recipe.difficulty === 'Media' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                  {recipe.difficulty}
                </span>
                <span className="text-gray-400 text-sm">{recipe.category}</span>
              </div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">{recipe.title}</h2>
              <Link to={`/receta/${recipe.id}`} className="block w-full text-center bg-blue-700 text-white py-2 rounded hover:bg-blue-800 transition">
                Ver Preparación
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Home;
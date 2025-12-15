import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';

const RecipeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleFavorite, savedRecipes } = useRecipes();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  const isFavorite = savedRecipes.some(r => r.id === Number(id));

  // Obtener detalles vía GraphQL Mock 
  useEffect(() => {
    const fetchGraphQL = async () => {
      // Nota: Fetch real a endpoint simulado /graphql
      const query = `
        query GetRecipe($id: ID!) {
          recipe(id: $id) {
            id title difficulty category image ingredients method time
          }
        }
      `;
      
      try {
        const response = await fetch('/graphql', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            query,
            variables: { id }
          })
        });
        const json = await response.json();
        if(json.data) setRecipe(json.data.recipe);
      } catch (e) {
        console.error("Error GraphQL", e);
      } finally {
        setLoading(false);
      }
    };
    fetchGraphQL();
  }, [id]);

  if (loading) return <div className="text-center p-10">Buscando ingredientes...</div>;
  if (!recipe) return <div className="text-center p-10">Receta no encontrada.</div>;

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <button onClick={() => navigate(-1)} className="mb-4 text-gray-600 hover:text-red-700">← Volver</button>
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <img src={recipe.image} alt={recipe.title} className="w-full h-80 object-cover" />
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-4xl font-bold text-gray-900">{recipe.title}</h1>
            <button 
              onClick={() => toggleFavorite(recipe)}
              className={`px-6 py-2 rounded-full font-bold transition ${isFavorite ? 'bg-red-100 text-red-600 border border-red-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {isFavorite ? 'Guardada' : 'Guardar'}
            </button>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8 text-center">
            <div className="bg-orange-50 p-4 rounded-lg">
              <span className="block text-gray-500 text-sm">Tiempo</span>
              <span className="font-bold text-xl text-orange-700">{recipe.time}</span>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <span className="block text-gray-500 text-sm">Dificultad</span>
              <span className="font-bold text-xl text-blue-700">{recipe.difficulty}</span>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <span className="block text-gray-500 text-sm">Categoría</span>
              <span className="font-bold text-xl text-green-700">{recipe.category}</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 border-b pb-2">Ingredientes</h3>
              <ul className="space-y-2">
                {recipe.ingredients.map((ing, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-700">
                    <span className="w-2 h-2 bg-red-500 rounded-full"></span> {ing}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 border-b pb-2">Preparación</h3>
              <p className="text-gray-700 leading-relaxed">{recipe.method}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default RecipeDetail;
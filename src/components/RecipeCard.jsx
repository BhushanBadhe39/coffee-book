import React from 'react'
import Previous from './Previous'
import { Link } from 'react-router-dom'

export default function RecipeCard(props) {
  return (
    <Link to={`/recipe/${props.category}/${props.recipe.id}`}>
    <div className="max-w-sm rounded-3xl bg-white shadow-md overflow-hidden">
      {/* Image */}
      <div className=' pb-4'>
        <img
          src={props.recipe.image}
          alt={props.recipe.name}
          className="w-full h-56 object-cover rounded-t-2xl"
        />
      </div>

      {/* Content */}
      <div className="px-6 pb-6">
        <h3 className="text-xl font-semibold text-indigo-900">
          {props.recipe.name}
        </h3>

        <p className="mt-2 text-gray-500 text-sm">
          {props.recipe.description}
        </p>

        {/* Tag */}
        <span className="inline-block mt-4 rounded-full bg-gray-200 px-4 py-1 text-sm text-gray-600">
          {props.category}
        </span>
        {props.recipe.difficulty && (
          <span className="inline-block mt-4 rounded-full bg-gray-200 px-4 py-1 text-sm text-gray-600">
            {props.recipe.difficulty}
          </span>
        )}
        
      </div>
    </div>
    </Link>
  )
}

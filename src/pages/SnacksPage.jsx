import React, { useState } from 'react'
import snackData from '../assets/snacks.json'
import RecipeCard from '../components/RecipeCard'
import Previous from '../components/Previous'

export default function SnacksPage() {
    const [snackRecipes, setSnackRecipes] = useState(snackData)
    const searchSnacks = (query) => {
        if(!query.trim()){
            setSnackRecipes(snackData);
        }
        const filteredRecipes = snackData.filter(recipe =>
          recipe.name.toLowerCase().includes(query.toLowerCase())
        );
        setSnackRecipes(filteredRecipes);
      }
  return (
    <div className=' bg-purple-200 pb-15'>
    <Previous/>
        <div className='  flex flex-col items-center gap-10 py-20'>
            <h1 className='text-7xl font-bold text-center'>Snack Recipes</h1>
            <h2 className='text-3xl text-center'>Delicious treats to pair with your favorite coffee</h2>
        </div>
        <div className=' bg-white px-20 py-5'>
            <label htmlFor="search" className='text-2xl font-bold text-purple-900'>Search</label>
            <input 
                type="text"
                id="search"
                placeholder="Search snack recipes..."
                className="w-full p-2 border border-purple-300 rounded-md mt-2"
                onChange={(e) => searchSnacks(e.target.value)}/>
        </div>
        {/* menu items here */}
        <div className=' grid grid-cols-4 gap-8 px-30 pt-10 bg-purple-200'>
            {snackRecipes.map((recipe, index) => (
                <RecipeCard key={index} recipe={recipe} category="snacks"/>
            ))}
        </div>
    </div>
  )
}

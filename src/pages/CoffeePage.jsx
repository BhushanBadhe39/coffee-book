import React, { useState } from 'react'
import coffeeData from '../assets/coffee.json'
import RecipeCard from '../components/RecipeCard'
import Previous from '../components/Previous'

export default function CoffeePage() {
    const [coffeeRecipes, setCoffeeRecipes] = useState(coffeeData)
    const [filters, setFilters] = useState({search: '',difficulty: '',type: '',})
    
    const updateFilter = (key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: value
        }))
    }

    const filteredRecipes = coffeeData.filter(recipe => {
        const matchesSearch =
            recipe.name.toLowerCase().includes(filters.search.toLowerCase())

        const matchesDifficulty =
            !filters.difficulty || recipe.difficulty === filters.difficulty

        const matchesType =
            !filters.type || recipe.type === filters.type

        return matchesSearch && matchesDifficulty && matchesType
    })

  return (
    <div className=' bg-purple-200  pb-15'>
    <Previous/>
        <div className=' flex flex-col items-center gap-10 py-20'>
            <h1 className='text-7xl font-bold text-center'>Coffee Menu</h1>
            <h2 className='text-3xl text-center'>Explore our collection of 40+ artisan coffee recipes</h2>
        </div>
        <div className=' bg-white py-5 px-20'>
            <label htmlFor="search" className='text-2xl font-bold text-purple-900'>Search</label><br/>
            <input 
                type="text"
                id="search"
                placeholder="Search coffee recipes..."
                className="w-1/2 p-2 border border-purple-300 rounded-md mt-2 mr-6 "
                onChange={(e) => updateFilter('search', e.target.value)}/>
            <select onChange={(e) => updateFilter('difficulty', e.target.value)} className="w-1/5 p-2 border rounded-md mr-6">
                <option value="">All Difficulties</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
            </select>
            <select onChange={(e) => updateFilter('type', e.target.value)} className="w-1/5 p-2 border rounded-md">
                <option value="">All Types</option>
                <option value="hot">Hot Coffee</option>
                <option value="cold">Cold Coffee</option>
                <option value="espresso">Espresso Based</option>
                <option value="specialty">Specialty</option>
            </select>

        </div>
        {/* menu items here */}
        <div className=' grid grid-cols-4 gap-8 px-30 pt-10 bg-purple-200'>
            {filteredRecipes.map((recipe, index) => (
                <RecipeCard key={index} recipe={recipe} category="coffee"/>
            ))}
        </div>
    </div>

  )
}

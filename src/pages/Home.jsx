import React from 'react'
import { Link } from 'react-router-dom'
import { Earth } from 'lucide-react'
import coffeeRecipes from '../assets/coffee.json'
import snackRecipes from '../assets/snacks.json'
import RecipeCard from '../components/RecipeCard'

export default function Home() {
  return (
    <div >
        <div className=' bg-purple-200'>
            <h1 className='text-7xl font-bold text-center pt-20'>Craft Your Perfect Cup</h1>
            <h2 className='text-3xl font-bold text-center mt-10'>Discover 40+ artisan coffee recipes and delicious snacks to pair</h2>
            <div className='flex justify-center mt-15 gap-10'>
                <Link to="/coffee"><button className='bg-purple-500 text-white px-8 py-4 rounded-full text-xl font-bold'>Coffee Recipes</button></Link>
                <Link to="/snacks"><button className='bg-purple-500 text-white px-8 py-4 rounded-full text-xl font-bold'>Snacks Recipes</button></Link>
            </div>
        </div>
        <div className='bg-purple-200'>
            <h1 className='text-5xl font-bold text-center pt-20'>Coffee Facts</h1>
            <div className=' px-40 py-15 grid grid-cols-3 gap-10'>
                <div className='bg-white rounded-3xl p-10 flex flex-col items-center gap-5'>
                    {/* <Earth size={64}/> */}
                    <h2 className='text-2xl font-bold mb-5'>Coffee is the second most traded commodity in the world</h2>
                    <p>Coffee is only second to oil in terms of global trade, with millions of people around the world relying on it for their livelihoods.</p>
                </div>
                <div className='bg-white rounded-3xl p-10 '>
                    <h2 className='text-2xl font-bold mb-5'>Coffee can improve physical performance</h2>
                    <p>Caffeine, a natural stimulant found in coffee, can increase adrenaline levels and improve physical performance, making it a popular choice among athletes.</p>
                </div>
                <div className='bg-white rounded-3xl p-10'>
                    <h2 className='text-2xl font-bold mb-5'>Coffee has health benefits</h2>
                    <p>Moderate coffee consumption has been linked to a reduced risk of several diseases, including Parkinson's disease, Alzheimer's disease, and certain types of cancer.</p>
                </div>
            </div>
        </div>
        {/* featured recipes */}
        <div className='bg-white py-20'>
            <h1 className='text-5xl font-bold text-center mb-10'>Featured Recipes</h1>
            <div className=' px-40 py-15 grid grid-cols-3 gap-10'>
                <RecipeCard recipe={coffeeRecipes[0]} category="coffee"/>
                <RecipeCard recipe={coffeeRecipes[1]} category="coffee"/>
                <RecipeCard recipe={coffeeRecipes[2]} category="coffee"/>
            </div>
            <h1 className='text-5xl font-bold text-center mb-5'>Perfect Pairings</h1>
            <h2 className='text-center mb-10' >Try our delicious snacks with your favorite brews!</h2>
            <div className=' px-40 py-15 grid grid-cols-4 gap-8'>
                <RecipeCard recipe={snackRecipes[0]} category="snack"/>
                <RecipeCard recipe={snackRecipes[1]} category="snack"/>
                <RecipeCard recipe={snackRecipes[2]} category="snack"/>
                <RecipeCard recipe={snackRecipes[3]} category="snack"/>
            </div>
        </div>
    </div>
  )
}

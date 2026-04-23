import React from 'react'
import RecipeCard from './RecipeCard'
import coffeeRecipes from '../assets/coffee.json'
import snackRecipes from '../assets/snacks.json'
import {Coffee} from 'lucide-react'
import Previous from './Previous'
import { useParams } from 'react-router-dom'

export default function RecipePage() {
    
    const {category, id} = useParams();
     let recipe;

  if (category === "coffee") {
    recipe = coffeeRecipes.find(r => String(r.id) === id);
  } else if (category === "snacks") {
    recipe = snackRecipes.find(r => String(r.id) === id);
  }
  if (!recipe) {
    return <h1 className="text-center text-4xl mt-20">Recipe not found</h1>;
  }

     

const instructions = recipe.instructions ?? recipe.steps ?? [];
  return (
   
    <div className=' bg-purple-200 relative'>   
        <Previous/>
        <h1 className='text-7xl font-bold text-center text-purple-950 pt-10'>{recipe.name}</h1>
        <h3 className='text-2xl text-center py-5'>{recipe.description}</h3>
        <div className=' flex justify-center'>

        <img src={recipe.image} alt={recipe.name} className=" w-1/3 rounded-3xl"/>
        </div>
        {category === "coffee" && (<div className=' w-1/2 border-2 border-white bg-white rounded-4xl grid grid-cols-3 justify-self-center gap-10 px-20 py-10 my-10'>
            <div className=' flex flex-col items-center gap-5'>
                <h2 className=' font-bold text-3xl text-purple-900'>Prep Time</h2>
                <h4 className=' font-medium text-2xl'>{recipe.prepTime}</h4>
            </div>
            <div className=' flex flex-col items-center gap-5'>
                <h2 className=' font-bold text-3xl text-purple-900'>Difficulty</h2>
                <h4 className=' font-medium text-2xl'>{recipe.difficulty}</h4>
            </div>
            <div className=' flex flex-col items-center gap-5'>
                <h2 className=' font-bold text-3xl text-purple-900'>Servings</h2>
                <h4 className=' font-medium text-2xl'>{recipe.servings}</h4>
            </div>
        </div>)
        }
        <div className=' w-1/2 border-2 border-white bg-white rounded-4xl flex flex-col justify-self-center gap-10 px-20 py-10 my-10'>
            <h2 className='font-bold text-4xl text-purple-900'>Ingredients</h2>
            <div className='flex flex-col gap-5'>
                {(recipe.ingredients??[]).map((ingredient, index) => (
                    <h1 key={index} className='text-xl p-5 bg-purple-100 rounded-xl flex gap-2'><Coffee color='#dab2ff
'/>{ingredient}</h1>
                ))}
            </div>
            
        </div>
        <div className=' w-1/2 border-2 border-white bg-white rounded-4xl flex flex-col justify-self-center gap-10 px-20 py-10 my-10'>
            <h2 className='font-bold text-4xl text-purple-900'>Instructions</h2>
            <div className='flex flex-col gap-5'>
                {instructions.map((instruction, index) => (
                    <h1 key={index} className='text-xl p-5 bg-purple-100 rounded-xl'><span className='font-bold mr-2 w-xl h-xl bg-purple-300 rounded-full px-3 py-1'>{index + 1}</span>{instruction}</h1>
                ))}
            </div>
        </div>
        <div className=' w-1/2 border-2 border-white bg-white rounded-4xl flex flex-col justify-self-center gap-10 px-20 py-10 my-10'>
            <h2 className=' font-bold text-4xl text-purple-900'>Video Tutorial</h2>
            <div className=' flex justify-center'>

            <iframe width="700" height="400" src={recipe.video} title={recipe.name} frameBorder="0" allowFullScreen></iframe>
            </div>
        </div>
        {recipe.tips && (<div className=' w-1/2 border-2 border-white bg-white rounded-4xl flex flex-col justify-self-center gap-10 px-20 py-10 my-10'>
            <h2 className=' font-bold text-4xl text-purple-900'>Tips</h2>
            <h4 className='text-xl p-5 bg-purple-100 rounded-xl'>{recipe.tips}</h4>
        </div>)
        }
        <div>
            <h1 className=' font-bold text-6xl text-center text-purple-950'>Perfect Pairings</h1>
            <div className=' grid grid-cols-4 gap-8 px-30 py-10'>

            {recipe.pairings.map((pairing, index) => (
                <RecipeCard key={index}
                recipe={category==="snacks" ? coffeeRecipes.find(r => r.id === pairing) : snackRecipes.find(r => r.id === pairing)} 
                category={category==="snacks" ? "coffee" : "snacks"}/>
            ))}
            </div>
        </div>
    </div>
  )
}

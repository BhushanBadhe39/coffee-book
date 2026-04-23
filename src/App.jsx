import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'
import CoffeePage from './pages/CoffeePage'
import SnacksPage from './pages/SnacksPage'
import RecipePage from './components/RecipePage'
import coffeeRecipes from './assets/coffee.json'
import snackRecipes from './assets/snacks.json'
import NotFound from './components/NotFound'

function App() {

  return (
    <div>
      <BrowserRouter>                                                                                   {/*Routing */}
        <Navbar/>
        <Routes>
          <Route path='/' element = {<Home/>} />
          <Route path='/coffee' element = {<CoffeePage/>} />
          <Route path='/snacks' element = {<SnacksPage/>} />
          <Route path='/recipe/:category/:id' element = {<RecipePage/>} />
          <Route path='*' element = {<NotFound/>}/>
        </Routes>
        {/* <Home/> */}
        {/* <CoffeePage/> */}
        {/* <SnacksPage/> */}
        <Footer/>
      </BrowserRouter>
    </div>
  )
}

export default App

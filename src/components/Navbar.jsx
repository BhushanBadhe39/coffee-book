import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-purple-200 px-40 py-8">
        <div className="font-bold text-5xl">Coffee Book</div>
        <div className="flex gap-10 border-2 rounded-full px-10 py-5">
            <Link to="/"><h3 className=' font-semibold text-2xl'>Home</h3></Link>
            <Link to="/coffee"><h3 className=' font-semibold text-2xl'>Coffee</h3></Link>
            <Link to="/snacks"><h3 className=' font-semibold text-2xl'>Snacks</h3></Link>
        </div>
    </nav>
  )
}

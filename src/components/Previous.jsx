import React from 'react'
import { ArrowBigLeft } from 'lucide-react'
import {useNavigate} from 'react-router-dom'
export default function Previous() {
  const navigate = useNavigate();
  return (
    <div className=' px-10'>
        <button className='fixed bottom-20 right-12 w-14 h-14 rounded-full bg-purple-500' onClick={() => navigate(-1)}><ArrowBigLeft size={40} color="#3c0366" fill='#3c0366' className=' cursor-pointer justify-self-center' /></button>
    </div>
  )
}

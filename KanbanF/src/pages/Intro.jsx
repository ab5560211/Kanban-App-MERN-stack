import React from 'react'
import { Link } from 'react-router-dom'

const Intro = () => {
  return (
    <div className='h-screen flex flex-col items-center justify-center bg-zinc-900 text-white px-4'>
      
      <div className="text-center space-y-4">
        <h1 className='text-4xl font-bold'>
          Welcome to Kanban Board
        </h1>

        <p className='text-zinc-400 text-sm'>
          Manage your tasks, track progress, and stay organized
        </p>

        <div className="flex gap-4 justify-center mt-6">
          
          <Link 
            to='/login' 
            className="border border-zinc-600 px-5 py-2 rounded-md hover:bg-zinc-800 transition font-medium"
          >
            Login
          </Link>

          <Link 
            to='/signup' 
            className="bg-blue-600 px-5 py-2 rounded-md hover:bg-blue-700 transition font-medium"
          >
            Sign Up
          </Link>

        </div>
      </div>

    </div>
  )
}

export default Intro
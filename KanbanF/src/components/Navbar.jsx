import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = ({ HandleLogout }) => {
    return (
        <header className=' bg-zinc-800 flex justify-between p-2 py-4 items-center'>
            <Link to='/'> <div className="left font-bold text-3xl p-2">
                Kanban <span className='text-purple-800'> Board</span>
            </div></Link>


{/* 
            <button className="px-5 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold shadow-md hover:scale-105 hover:shadow-lg transition duration-200 active:scale-95">
                Add Task
            </button>

<button className="px-5 py-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition duration-200">
  Rename
</button>
<button className="px-5 py-2 rounded-lg border border-gray-400 text-gray-300 hover:bg-gray-700 hover:text-white transition duration-200">
  Cancel
</button>
<button className="px-5 py-2 rounded-lg bg-red-500/80 text-white font-semibold hover:bg-red-600 transition duration-200 shadow-md">
  Delete
</button> */}


            {localStorage.getItem('isAuth') ?

                <div>
                    <button className="login border p-1.5 px-3 cursor-pointer rounded-md hover:bg-gray-800 transition" onClick={HandleLogout}>Logout</button>
                </div>
                :
                <div className="profile flex font-bold text-xl items-center  gap-2">
                    <Link to='/login' className="login border p-1.5 px-3 rounded-md hover:bg-gray-800  hover:border-gray-800 transition" >
                        Login
                    </Link>
                    <Link to='/signup' className="login border p-1.5 px-3  rounded-md hover:bg-gray-800 hover:border-gray-800 transition">
                        Sign Up
                    </Link>

                </div>
            }
        </header>
    )
}

export default Navbar
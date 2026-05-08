import React from 'react'
import { Link } from 'react-router-dom'
const Create = ({ name, email, password, SignUp }) => {
    return (
        <div className='SignupPage  m-auto bg-zinc-700 flex justify-center items-center h-full p-5'>
            <div className="formBox w-2xl bg-zinc-900 p-5 flex flex-col items-center justify-center gap-2 rounded-md">
                <h1 className='text-3xl font-bold p-1'>TaskFlow</h1>
                <div className="wel flex flex-col items-center p-2">
                    <h3 className='text-xl p-1'>
                        Get Started
                    </h3>
                    <p className='text-sm'>Create an account to continue</p>
                </div>
                <form onSubmit={SignUp} action="" className='flex flex-col items-center w-full p-5 py-7 border border-zinc-400 rounded-xl gap-2  '>
                    <div className="inputs flex flex-col w-full gap-1">
                        <label className='text-sm  ' htmlFor="name">
                            Name
                        </label>
                        <input ref={name} onKeyDown={(key) => {
                            name.current.style.color = '#ffffff'
                            name.current.style.borderColor = '#e5e7eb'
                            if(key.key ==='Enter'){email.current.focus()}
                        }} type="text" placeholder='Name' className=' font-bold tracking-wide  bg-transparent border p-2 rounded outline-none border-zinc-400 focus:border-zinc-100 ' />
                    </div>
                    <div className="inputs flex flex-col w-full gap-1">
                        <label className='text-sm  ' htmlFor="email">
                            Email
                        </label>
                        <input ref={email} onKeyDown={(key) => {
                            email.current.style.color = '#ffffff'
                            email.current.style.borderColor = '#e5e7eb'
                            if(key.key ==='Enter'){password.current.focus()}
                        }} type="email" placeholder='Email Address' className='font-bold tracking-wide bg-transparent border p-2 rounded outline-none border-zinc-400 focus:border-zinc-100 ' />
                    </div>
                    <div className="inputs flex flex-col w-full gap-1 ">
                        <label className='text-sm  ' htmlFor="password">
                            Password
                        </label>
                        <input ref={password} onKeyDown={(key) => {
                            password.current.style.color = '#ffffff'
                            password.current.style.borderColor = '#e5e7eb'
                           
                        }} type="password" placeholder='Enter your password' className='font-bold tracking-wide bg-transparent border p-2 rounded outline-none border-zinc-400 focus:border-zinc-100' />
                    </div>
                    <div className="policy w-full flex items-center gap-1" >
                        <input type="checkbox" required name="" className='' />
                        <p> I agree to the Terms of Service</p>
                    </div>
                    <button type='submit' className='w-full bg-blue-700 p-2 my-2 rounded-md text-xl hover:bg-blue-800 cursor-pointer'>Sign Up</button>
                    {/* <a href="" className='self-end text-sm p-1 underline text-blue-500'>Forgot Password?</a> */}
                    <div className="Signup text-sm flex items-center">


                        <p>Already have an account?<Link className='text-lg text-blue-500 hover:text-blue-600' to='/login'> Log In</Link></p>

                    </div>
                </form>
            </div>
        </div>




    )
}

export default Create
import axios from 'axios'
import React from 'react'
import { useRef } from 'react'
import { useState } from 'react'
import { API_URL } from "../config/api";

const Rename = ({renameOpen,setRenameOpen,getCols}) => {
// const [first, setfirst] = useState("")
const first = useRef('')
const RenameCol = async ()=>{
    if (first.current.value === ''){
        first.current.style.borderColor = 'red' ;
        return ;
    } 
    first.current.style.borderColor = '#e5e7eb';
    try {
        const val = first.current.value
        const res = await axios.put(`${API_URL}col/colUpdate/${renameOpen}`,{name:val})
        // console.log(res)
        first.current.value = '';
        setRenameOpen(null);
        getCols();
    } catch (error) {
       console.log(error); 
    }

}


  return (
    <div className='absolute z-[9999] top-1/2 rounded-md left-1/2 transform -translate-x-1/2 -translate-y-1/2 min-w-xs w-1/3 bg-gray-800 border  flex justify-center flex-col gap-5 items-center p-3 py-6'>
        <button onClick={()=>setRenameOpen(false)} className='fixed top-2 right-4 text-2xl font-bold text-gray-300 hover:text-gray-400'>
            X
        </button>
        <h3 className='font-semibold text-xl p-1'>Add Todo List</h3>
        <input type="text" ref={first}  autoFocus onKeyDown={(key)=>{
            // console.log(key);
            if(key.key ==='Enter'){
                RenameCol();
            }
            first.current.style.borderColor = '#e5e7eb';
        }
        }  placeholder='Enter List Name' className='w-full p-2 border rounded outline-none font-semibold tracking-wider' />
        <button onClick={RenameCol} className='p-2 border rounded font-bold px-3 cursor-pointer hover:bg-gray-900 transition'>Rename List</button>
    </div>
  )
}

export default Rename
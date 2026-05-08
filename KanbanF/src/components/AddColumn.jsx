import React from 'react'
import { useState } from 'react'

const AddColumn = ({AddCol,setAddNewCol}) => {
      const [col, setCol] = useState('')
    
  return (
    <div className='absolute top-1/2 z-[9999] rounded-md left-1/2 transform -translate-x-1/2 -translate-y-1/2 min-w-xs w-1/3  bg-zinc-900/50 backdrop-blur-md border  flex justify-center flex-col gap-5 items-center p-3 py-6'>
        <button onClick={()=>setAddNewCol(false)} className='fixed top-2 cursor-pointer right-2 text-xl font-bold text-gray-300 hover:text-gray-400'>
            ❌
        </button>
        <h3 className='font-semibold text-xl p-1'>Add Todo List</h3>
        <input type="text" value={col} autoFocus onKeyDown={(key)=>{
            // console.log(key);
            if(key.key ==='Enter'){
                AddCol(col);
                setCol('')
            }
        }
        } onChange={(e)=>setCol(e.target.value)} placeholder='Enter List Name' className='w-full p-2 border rounded outline none font-semibold tracking-wider' />
        <button onClick={()=>{
            if (col ==='')return;

            AddCol(col);
            setCol('')

        }} className='p-2 border rounded font-bold px-3 cursor-pointer hover:bg-gray-900 transition'>Add List</button>
    </div>
  )
}

export default AddColumn
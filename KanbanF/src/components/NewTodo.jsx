import React from 'react'
import { useRef } from 'react'
import { useState } from 'react'

const NewTodo = ({postId,setPostId,AddPost}) => {

const todo = useRef('')
function addTodo(){
    if(todo.current.value ===''){
            todo.current.style.borderColor = 'red'
            todo.current.focus();
        return
    }
todo.current.style.borderColor = '#e5e7eb'
 const data = {
    name : todo.current.value,
    columnId : postId
}
AddPost(data);
setPostId(null)
todo.current.value = ''
} 




  return (
    <div className='absolute z-[9999] top-1/2 rounded-md left-1/2 transform -translate-x-1/2 -translate-y-1/2 min-w-xs w-1/3 bg-white/10 backdrop-blur-xl border  flex justify-center flex-col gap-5 items-center p-3 py-6'>
        <button onClick={()=>setPostId(null)}  className='fixed top-2 right-2 text-xl cursor-pointer font-bold text-gray-300 hover:text-gray-400'>
            ❌
        </button>
        <h3 className='font-semibold text-xl p-1'>Add New Todo</h3>
        <input type="text" autoFocus ref={todo} onKeyDown={(key)=>{
            if(key.key ==='Enter'){
                addTodo();
                return

            }
            todo.current.style.borderColor = '#e5e7eb';
        }}  placeholder='Enter List Name'  className='w-full p-2 border rounded border-gray-200 outline-none font-semibold tracking-wider' />
        <button onClick={addTodo}  className='p-2 border rounded-md font-bold px-3 bg-blue-500 cursor-pointer hover:bg-blue-600 transition'>Add List</button>
    </div>
  )
}

export default NewTodo
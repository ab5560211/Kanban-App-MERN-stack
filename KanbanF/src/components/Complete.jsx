import React from 'react'

const Complete = () => {
  return (
        <div className='main bg-[#282B3B] w-72 p-2 py-3 h-full flex flex-col  rounded-md'>
            <div className=" top flex items-center justify-between p-2">
                <h2 className='font-bold text-2xl'>Complete</h2>
                <span className='font-bold text-2xl'>..</span>
            </div>
            <hr className='my-3' />
            <div className="todos w-full h-full flex items-center justify-start flex-col gap-2">
                <div className="todo rounded-md bg-[#1d1f2b] flex w-full  justify-between items-center p-2  ">
                    <h3 className='p-2 font-bold  capitalize'>todo name</h3>
                    <span className='bg-red'>mark</span>
                </div>
                <div className="todo rounded-md bg-[#1d1f2b] flex w-full  justify-between items-center p-2  ">
                    <h3 className='p-2 font-bold  capitalize'>todo name</h3>
                    <span className='bg-red'>mark</span>
                </div>
                <div className="todo rounded-md bg-[#1d1f2b] flex w-full  justify-between items-center p-2  ">
                    <h3 className='p-2 font-bold  capitalize'>todo name</h3>
                    <span className='bg-red'>mark</span>
                </div>
                
               
            
            </div>
            </div>
  )
}

export default Complete
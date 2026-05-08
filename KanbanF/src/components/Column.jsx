import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useDroppable } from "@dnd-kit/core";
import Card from './Card';
import { useDraggable } from "@dnd-kit/core";
import { API_URL } from "../config/api";

const Column = ({ elem, setPostId, AddPost, setOpenCard,HandleLogout, todos, getCols, setRenameOpen }) => {
    // const API = import.meta.env.VITE_API_URL;
    const [open, setOpen] = useState(false);

    const {
        attributes,
        listeners,
        setNodeRef: dragRef,
        transform
    } = useDraggable({
        id: elem._id,
        data: { type: "column" },activationConstraint: {
  delay: 120,
  tolerance: 5
}
    });

   const { setNodeRef: dropRef } = useDroppable({
  id: elem._id,
  data: {
    type: "column",   // 🔥 IMPORTANT
  }
});


    const HandleDelete = async () => {
        try {
            const res = await axios.delete(`${API_URL}col/delete/${elem._id}`)
            
            getCols();
            setOpen(!open)
        } catch (error) {
            console.log(error);

        }
    }







    return (
        // onClick={()=>setOpen(false)}

        <div
            ref={(node) => {
                dragRef(node);
                dropRef(node);
            }}

            style={{
                transform: transform
                    ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
                    : undefined,
                     zIndex: transform ? 999 : 1
            }} className='main  w-72 p-2 pb-0.5  flex flex-col justify-start  relative gap-2 max-h-[90vh] h-fit   bg-white/10 backdrop-blur-md   border-white/10 shadow-md shadow-white/20 rounded-md'>
            <div
  {...listeners}
  {...attributes}
  className="cursor-grab w-full h-3 block m-auto opacity-30 hover:opacity-100 items-center justify-center"
>
  <span className="leading-none flex items-center justify-center w-full h-full">
    ⠿
  </span>
</div>
            <div className=" top flex relative  items-center justify-between p-2">
                <h2 title={elem.name} className='font-bold text-2xl capitalize w-7/8 overflow-hidden'>{elem.name}</h2>
                <button onClick={(e) => {
                    setOpen(!open)
                    // e.stopPropagation();
                }} className="flex flex-col items-center justify-center gap-[2px] cursor-pointer p-2 rounded hover:bg-white/10 absolute top-1/2 transform -translate-y-1/2 right-0.5">
                    <span className="w-1 h-1 bg-white rounded-full"></span>
                    <span className="w-1 h-1 bg-white rounded-full"></span>
                    <span className="w-1 h-1 bg-white rounded-full"></span>
                </button>
                {open && <div className="kababMenu transition duration-200 absolute bg-zinc-800 border border-zinc-500 z-[9999] rounded right-4 gap-1 top-10 flex flex-col p-1.5 ">
                    <button onClick={HandleDelete} className="px-5 py-2 rounded-md bg-red-500/80 text-white font-semibold hover:bg-red-600 transition duration-200 shadow-md">Delete</button>
                    <button onClick={() => {
                        setRenameOpen(elem._id)
                        setOpen(!open)
                    }} className="px-5 py-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition duration-200">Rename</button>
                </div>}
            </div>
            <hr className='my-1' />
            <div className="todos w-full  scrollbar flex  flex-col  overflow-y-auto overflow-x-hidden p-1  ">
                {todos.map((e, i) => (
                    <Card setOpenCard={setOpenCard} key={e._id} e={e} getCols={getCols} i={i} />
                ))
                }
                {/* bg-[#1d1f2b] */}


            </div>
            {todos.length === 0 && <p className='block m-auto p-1 text-gray-300'>no task available</p>}
            <div className="postButton flex   rounded  ">
                <button onClick={(e) => {
                    e.stopPropagation()
                    setPostId(elem._id)
                }
                }
                 className="px-5 py-2 z-[9999] rounded-lg bg-gradient-to-r from-indigo-500 hover:from-indigo-700 to-purple-600 hover:to-purple-800 text-white font-semibold shadow-md cursor-pointer hover:shadow-lg transition duration-200 sticky w-13/14   transform  bottom-0 ">
                    Add new todo
                </button>
            </div>

        </div >
    )
}

export default Column
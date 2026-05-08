import axios from 'axios'
import React, { useEffect, useState } from 'react'
import DescriptionEditor from "./DescriptionEditor";
import Comments from './Comments';

import { API_URL } from "../config/api";

const CardDetails = ({ close, openCard, setSubTodo, AddSubTodo, subTodo, getPost }) => {
    // const API = import.meta.env.VITE_API_URL;
    const [desc, setDesc] = useState("");
    const [newName, setNewName] = useState("");
    const [updateCard, setUpdateCard] = useState(false);


    const todoDelete = async () => {

        // event.stopPropagation();
        // console.log('btn')

        try {
            const res = await axios.delete(`${API_URL}post/delete/${openCard._id}`)
            getPost();
            close(null)
        } catch (error) {
            console.log(error);
        }
    }




    const handleChecked = async (e, id) => {
        try {
            const res = await axios.put(
                `${API_URL}post/checkbox/${openCard._id}/${id}`, {
                val: e
            }
            )
            // console.log(res.data)
            await getPost();
            close(res.data);

        } catch (err) {
            console.log(err)
        }
    }

    const handledesc = async (e, id) => {
        try {
            console.log(desc)
            if (desc === '') return
            const res = await axios.put(`${API_URL}post/desc/${openCard._id}`, {
                desc: desc
            })
            // console.log(res.data)
            close(res.data);
            setDesc('')
            await getPost();
        } catch (err) {
            console.log(err)
        }
    }



    const subTodoDel = async (val1, val2, user) => {
        try {
            const res = await axios.delete(`${API_URL}post/subTodo/del/${val1}/${val2}`)
            console.log(res.data)
            await getPost();
            close(res.data);
            // setDesc('')
        } catch (err) {
            console.log(err)
        }
    }


    const handleUpdate = async () => {
        try {
            // console.log(desc)
            if (newName === '') return
            const res = await axios.put(`${API_URL}post/update/${openCard._id}`, {
                desc: desc,
                name: newName
            })


            // console.log(res.data)
            close(res.data);
            setDesc('')
            // editorRef.current?.commands.setContent("");

            setNewName('')
            setUpdateCard(false)
            await getPost();
        } catch (err) {
            console.log(err)
        }
    }




    return (
        <div
            className=' container scrollbar flex justify-center items-center flex-col h-7/8 rounded-md overflow-y-auto  fixed  top-1/2  left-1/2 transform -translate-x-1/2 -translate-y-1/2   bg-black/90 z-10'>
            <div className=" w-full h-full relative p-2  flex flex-col gap-1 ">
                <button onClick={() => {
                    close(null)
                }} className='font-bold p-1  right-1 bg-zinc-900 hover:bg-zinc-950 cursor-pointer   text-white text-xl  top-1 rounded-md absolute'>❌</button>

                <div className='border flex flex-col gap-2 p-2 py-3 mt-10 rounded w-full h-fit items-center'>
                    <h2 className='text-5xl p-1 capitalize'>{openCard.name}</h2>
                    <p className='text-xl p-1' dangerouslySetInnerHTML={{ __html: openCard.desc }}></p>
                <div className=' flex gap-2 p-1 px-4 rounded w-full h-fit justify-end'>
                    <button onClick={() => setUpdateCard(prev => !prev)} className="px-5 py-2 rounded-lg bg-green-500/80 text-white font-semibold hover:bg-green-700 transition duration-200 shadow-md cursor-pointer">Update</button>
                    <button onClick={todoDelete} className="px-5 py-2 rounded-lg bg-red-500/80 text-white font-semibold hover:bg-red-600 transition duration-200 shadow-md cursor-pointer">Delete</button>

                </div>
                </div>

                <div className='border w-full flex   gap-2 p-2 py-4 rounded h-auto items-start justify-between'>
                    <div className='w-3/5 p-1'>
                        <div className="main flex flex-col w-full gap-2 p-1 py-2">


                            {updateCard ? <>
                                <h2 className='block m-auto p-2 text-2xl font-bold'>Update Card</h2>
                                <input value={newName} autoFocus onChange={(e) => setNewName(e.target.value.trim())} type="text" placeholder='Enter New Name' className='border p-2 rounded w-full font-semibold px-3 bg-zinc-950 focus:bg-white/20 outline-none  border-white' />
                            </> : <h2 className='block m-auto p-2 text-2xl font-bold'>Add Description</h2>}


                            <DescriptionEditor key={openCard._id} value={desc} onChange={setDesc} />

                            {updateCard ?
                                <button onClick={handleUpdate} className='px-5 py-2 rounded-lg bg-green-500/80 text-white font-semibold hover:bg-green-700 transition duration-200 shadow-md cursor-pointer'>Update Card</button>
                                :
                                <button onClick={handledesc} className=' px-5 py-2 rounded-lg bg-zinc-600 text-white font-semibold hover:bg-zinc-700 transition duration-100 shadow-md cursor-pointer'>Add Desc</button>
                            }

                        </div>

                        <h3 className='font-semibold text-xl p-1 py-2 mt-2'>Todos List</h3>

                        <div className="items h-48 overflow-y-auto flex flex-col gap-1 border rounded  w-full p-1">
                            {openCard?.subTodo?.map((element, i) => (
                                <div key={i} className=" flex gap-2 items-center font-semibold p-1 capitalize">
                                    <input type="checkbox" name="todo" id="" checked={element.status} onChange={(e) => {
                                        handleChecked(e.target.checked, element._id)
                                    }} className=' h-4 w-4 rounded accent-green-500 ' />
                                    <h4>{element.name}</h4>
                                    <button onClick={() => subTodoDel(openCard._id, element._id)} className='ml-5  text-red-500 cursor-pointer hover:bg-zinc-950 p-0.5 transition duration-150 px-2 rounded'>X</button>
                                </div>

                            ))}
                            {openCard?.subTodo?.length <= 0 && <p className='p-2 text-zinc-400'>No todo added</p>}


                        </div>
                        <div className="AddTodo flex items-center gap-2 w-full p-1 py-2">
                            <input type="text" value={subTodo} placeholder='Add Sub Todo' onChange={(e) => setSubTodo(e.target.value)} name="todo" id="" className='border p-2 rounded w-1/3 font-semibold px-3 bg-white/10 focus:bg-white/20 outline-none border-white' />
                            <button onClick={AddSubTodo} className=' border rounded-md font-semibold p-2 px-4 bg-blue-600 cursor-pointer hover:bg-blue-700 transition duration-200 '>
                                Add Todo
                            </button>
                        </div>
                    </div>
                    <Comments post={openCard} setPost={close} getPost={getPost} />
                </div>
            </div>

        </div>
    )
}

export default CardDetails
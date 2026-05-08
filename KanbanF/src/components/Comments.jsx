import axios from 'axios'
import React, { useState } from 'react'
import { API_URL } from "../config/api";

const Comments = ({ post, setPost, getPost }) => {
// const API = import.meta.env.VITE_API_URL;

  const [commentValue, setCommentValue] = useState("")



  const AddComment = async (idd) => {
    const userr = JSON.parse(localStorage.getItem('user'))
    // console.log(userr)


    try {
      const res = await axios.put(`${API_URL}post/comment/${idd}`, {
        user: userr,
        comment: commentValue
      })

      // console.log(res.data)
      // console.log(card)
      setPost(res.data)
      await getPost()
      setCommentValue('')
    } catch (error) {
      console.log(error.message)
    }
  }

  const HandleLike = async (idd) => {
    try {
      const res = await axios.put(`${API_URL}post/comment/like/${post._id}/${idd}`)

      // console.log(res.data)

      setPost(res.data)
      await getPost()
      // setCommentValue('')
    } catch (error) {
      console.log(error.message)
    }
  }



  return (
    <aside className='w-2/5 flex flex-col justify-start gap-1 h-full border rounded-md p-1'>

      <h3 className='block mx-auto text-xl p-1 font-semibold'>Add your Comments</h3>

      <div className="commentsInput p-1 flex gap-1 items-center   rounded">
        <input value={commentValue} onChange={(e) => setCommentValue(e.target.value)} type="text " placeholder='Write your comment' className=' outline-none border rounded p-2 w-full  placeholder:text-white/20' />
        <button onClick={() => AddComment(post._id)} className='  border rounded self-end p-2 px-4 outline-none hover:bg-zinc-950 cursor-pointer'>
          Send
        </button>
      </div>
      <div className="commentsBox flex flex-col gap-2">
        {post?.comments?.map((element, i) => (
          <div key={i} className="commentsInput p-2 py-1 flex overflow-hidden h-auto flex-col   border rounded">
            <h3 className='text-zinc-600 text-sm'>~{element.user}</h3>
            <p className='p-0.5'>{element.comment}</p>
            <button className='self-end p-1 hover:bg-zinc-900 rounded px-2' onClick={() => HandleLike(element._id)}>
              {element.liked ? "Liked" : "Like"}
            </button>
          </div>

        ))}
        {post.comments.length == 0 && <p className='block mx-auto p-2 text-zinc-500 font-semibold'>No Comments</p>}


      </div>



    </aside>

  )
}

export default Comments
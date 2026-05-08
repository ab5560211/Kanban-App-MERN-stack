import React from 'react'
import Column from '../components/Column'
import Progress from '../components/Progress'
import Complete from '../components/Complete'
import { useState } from 'react'
import { DndContext, DragOverlay, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { useDroppable } from "@dnd-kit/core";
import axios from 'axios'
import { useEffect } from 'react'
import Rename from '../components/Rename'
import CardDetails from '../components/CardDetails'
import { API_URL } from "../config/api";

const Board = ({ colA, setColA, setAddNewCol, setPostId, AddPost, HandleLogout, getCols }) => {
 
  // console.log(API_URL_URL)
  const [activeTodo, setActiveTodo] = useState(null);

  const [todos, setTodos] = useState([])
  const [openCard, setOpenCard] = useState(null)
  const [renameOpen, setRenameOpen] = useState(null)
  const [subTodo, setSubTodo] = useState('')









  const getPost = async () => {
    try {
      const res = await axios.get(`${API_URL}post/getPosts`
      )
      // console.log(res)
      setTodos(res.data.posts)

    } catch (err) {
      console.log(err)
    }
  }
  const getPostsByColumn = (colId) => {
    return todos.filter(p => p.columnId === colId);
  };

  const AddSubTodo = async () => {
    if (!subTodo.trim()) return;
    if (!openCard) return
    try {
      const res = await axios.post(
        `${API_URL}post/subTodo/${openCard._id}`, {
        name: subTodo
      }
      )
      // console.log(res.data)
      setSubTodo('')
      setOpenCard(res.data);
      getPost();

    } catch (err) {
      console.log(err)
    }
  }









  useEffect(() => {
    getPost()
  }, [AddPost])
  useEffect(() => {
    setTodos([])
  }, [HandleLogout])


  const handleDragStart = (event) => {
    const { active } = event;

    if (active.data.current?.type === "card") {
      const found = todos.find(t => t._id === active.id);
      setActiveTodo(found);
    }
  };



  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        delay: 150,
        tolerance: 5,
      },
    })
  );



  const handleDragEnd = async (event) => {
    const { active, over } = event;

    setActiveTodo(null);

    if (!over) return;

    const activeType = active.data.current?.type;
    const overId = over.id;

    if (activeType === "card") {
      const activeCardId = active.id;
      const activeCard = todos.find(t => t._id === activeCardId);

      if (!activeCard) return;


      // CASE 1: dropped on COLUMN
      const isColumn = colA.some(c => c._id === overId);

      if (isColumn) {
        const columnId = overId;

        await axios.put(`${API_URL}post/updateColumn`, {
          postId: activeCardId,
          columnId
        });
        getCols();
        await getPost();
        return;
      }

      // CASE 2: dropped on CARD (same column reorder)
      const overCard = todos.find(t => t._id === overId);

      const isCardDrop = overCard && over?.data?.current?.type === "card";
      if (!isCardDrop) return;

      const sameColumn = activeCard.columnId === overCard.columnId;

      if (!sameColumn) {
        await axios.put(`${API_URL}post/updateColumn`, {
          postId: activeCardId,
          columnId: overCard.columnId
        });

        getCols();
        await getPost();
        return; // IMPORTANT: stop here
      }

      const columnCards = todos
        .filter(t => t.columnId === activeCard.columnId)
        .sort((a, b) => a.order - b.order);

      const oldIndex = columnCards.findIndex(c => c._id === activeCardId);
      const newIndex = columnCards.findIndex(c => c._id === overId);

      const reordered = [...columnCards];
      const [moved] = reordered.splice(oldIndex, 1);
      reordered.splice(newIndex, 0, moved);

      const updates = reordered.map((c, i) => ({
        id: c._id,
        order: i
      }));

      await axios.put(`${API_URL}post/reorder`, { updates });

      getCols();
    }

    // 👉 COLUMN MOVE
    if (activeType === "column") {
      const activeColId = active.id;
      const overColId = overId;

      if (activeColId === overColId) return;

      const oldIndex = colA.findIndex(c => c._id === activeColId);
      const newIndex = colA.findIndex(c => c._id === overColId);

      const newCols = [...colA];
      const [moved] = newCols.splice(oldIndex, 1);
      newCols.splice(newIndex, 0, moved);
      setColA(newCols);

      await axios.put(`${API_URL}col/reorder`, {
        columns: newCols.map((c, i) => ({
          id: c._id,
          order: i
        }))
      });
    }

    getCols();
  };

  return (
    <DndContext sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}>
      <div className=' m-auto text-white overflow-x-scroll bg-zinc-900 w-full overflow-hidden  h-screen flex  p-3 scrollbar2  '>
        <div className='w-fit flex gap-3  '>
          {colA.map((elem) => (
            <Column setOpenCard={setOpenCard} key={elem._id} setRenameOpen={setRenameOpen} todos={getPostsByColumn(elem._id)} elem={elem} AddPost={AddPost} setPostId={setPostId} getCols={getCols} />

          ))}
          {colA.length === 0 &&
            <div className='main bg-white/20 w-72 p-2 h-fit flex  rounded-md  '>

              <p className='block m-auto p-1 text-gray-300'>No list available</p>
            </div>}
          <div className="newCol m-0  bg-transparent w-72 h-full flex items-start px-2 py-1  rounded-md">
            <button onClick={() => setAddNewCol(true)} className="px-6 py-2 rounded-md bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition duration-200 text-xl">Add new list</button>
          </div>
        </div>
      </div>
      <DragOverlay>
        {activeTodo ? (
          <div

            className="todo rounded-md relative transition-transform duration-200 ease-out   bg-zinc-800 flex w-full  justify-between items-center p-2 border  h-32  "
          >
            <h3 className='p-2 font-bold  cAPI_URLtalize'>{activeTodo.name}</h3>
            {/* <button className='hover:bg-zinc-600 transition duration-150 p-1 rounded absolute top-1/2 right-2 transform -translate-y-1/2'>❌</button> */}

          </div>

        ) : null}
      </DragOverlay>
      {renameOpen &&
        <Rename getCols={getCols} setRenameOpen={setRenameOpen} renameOpen={renameOpen} />
      }
      {openCard &&
        <CardDetails AddSubTodo={AddSubTodo} getPost={getPost} subTodo={subTodo} setSubTodo={setSubTodo} openCard={openCard} close={setOpenCard} />
      }




    </DndContext>
  )
}

export default Board
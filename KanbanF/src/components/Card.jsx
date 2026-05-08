import React, { useEffect, useState } from 'react'
import { useDraggable, useDroppable } from "@dnd-kit/core";
import axios from 'axios';
const Card = ({ e, i, getCols, setOpenCard }) => {
    const [subComp, setSubComp] = useState([])
    const [subAll, setSubAll] = useState([])

    const checkUpdate = () => {
        const all = e.subTodo || [];
        setSubAll(all);
        //   setSubAll(e.subTodo)
        setSubComp(all.filter((e) => e.status === true))

    }


    useEffect(() => {

        checkUpdate()

    }, [e])




    const { setNodeRef: dropRef } = useDroppable({
        id: e._id,
        data: {
            type: "card",
            columnId: e.columnId,
            order: e.order
        }
    });

    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: e._id,
        data: { type: "card", columnId: e.columnId },
    });

    // const style = {
    //     transform: transform
    //         ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
    //         : undefined,
    //     zIndex: transform ? 999 : i,
    // };


    return (
        <div className=' group relative flex-col overflow-hidden w-full flex rounded-md bg-zinc-800 p-2  h-28 min-h-28 border transition duration-300 ' style={
            { marginTop: i === 0 ? "0px" : "-20px", zIndex: i }
        }>
            <div
                {...listeners}
                {...attributes}
                className="top cursor-grab h-5 absolute top-0 left-0 w-full">

            </div>
            <div onClick={() => setOpenCard(e)} ref={(node) => {
                setNodeRef(node)
                dropRef(node)
            }}


                className="todo flex w-full rounded-md   items-center h-full   "
            >
                <h3 title={e.name} className='p-2 font-bold  capitalize w-7/8 overflow-hidden'>{e.name}</h3>
            </div>
            <div className="foot flex gap-0.5">
                {(subAll.length === subComp.length && subAll.length !== 0) ?
                    <div className="box flex items-center  ">
                        <span className='w-fit bg-green-500 border p-0.5 h-fit tracking-wider px-1 flex justify-center items-center font-bold rounded'> {subComp.length}/{subAll.length}</span>

                    </div>
                    :
                    subAll.length !== 0 &&
                    <div className="box flex items-center gap-0.5 ">
                        <span className='w-fit  h-fit tracking-wider bg-zinc-700 py-0.5 px-1 flex justify-center items-center font-bold rounded'> {subComp.length}/{subAll.length}</span>

                    </div>}
            </div>
        </div >
    )
}

export default Card
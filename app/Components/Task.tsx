'use client';

import { ITask } from "@/types/tasks";
import React, { FormEventHandler } from "react";
import { FaRegEdit } from "react-icons/fa";
import { FiTrash2 } from "react-icons/fi";
import Modal from "./Modal";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteTodo, editTodo } from "@/api";

interface TaskProps {
    task: ITask;
}

const Task: React.FC<TaskProps> = ({ task }) => {
    const Router = useRouter();
    const [modalOpenEdit, setModalEdit] = useState<boolean>(false);
    const [modalDelete, setModalDelete] = useState<boolean>(false);
    const [taskToEdit, setTaskToEdit] = useState<string>(task.text);
    const handleSubmitEditTodo: FormEventHandler<HTMLFormElement> = async (e) => {
        e.preventDefault();
        await editTodo({
            id: task.id, 
            text: taskToEdit   
        })
        setModalEdit(false);
        Router.refresh(); 
    };

    const handleDeleteTask = async (id: string) => {
        await deleteTodo(id);
        setModalDelete(false);
        Router.refresh();
    }
    return (
    <tr key={task.id}>
        <td className="w-full">{task.text}</td>
        <td className="flex gap-2">
           <FaRegEdit onClick={() => setModalEdit(true)} cursor='pointer' className="text-blue-400" size={18} /> 

            <Modal modalOpen={modalOpenEdit} setModalOpen={setModalEdit}>
          <form onSubmit={handleSubmitEditTodo}>
            <h3 className='font-bold text-lg'>EDIT the TASK</h3>
            <div className='modal-action'>

                <input 
                value={ taskToEdit } 
                onChange={(e) => setTaskToEdit(e.target.value) }
                type="text" 
                placeholder="Type here"
                 className="input input-bordered w-full" />
                <button type='submit' className='btn'>Submit</button>
            </div>
            </form>  
        </Modal>

        <FiTrash2 onClick={() => setModalDelete(true)} cursor='pointer' className="text-red-500" size={18}/>
        <Modal modalOpen={modalDelete} setModalOpen={setModalDelete}> 
            <h3 className="text-lg ">Are you sure, you want to delete this task.</h3>
            <div className="modal-action">
                <button onClick={() => {handleDeleteTask(task.id)}} className="btn">Yes</button>
            </div>
        </Modal>
        </td> 
      </tr> 
    )
}
 export default Task;   
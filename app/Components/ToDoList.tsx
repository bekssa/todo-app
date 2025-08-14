import { ITask } from "@/types/tasks";
import React from "react";
import Task from "./Task";

interface ToDoListProps {
    tasks: ITask[];
}

const ToDoList: React.FC<ToDoListProps> = ({ tasks }) => {
    return (
        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
  <table className="table">
    <thead>
      <tr className="bg-base-200">
        <th>Tasks</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
        {tasks.map(task => 
        <Task key = {task.id} task = {task}/>
        )}
    </tbody>
  </table>
</div>
    )
}

export default ToDoList;   
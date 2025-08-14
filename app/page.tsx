import { getAllTodos } from "@/api";
import AddTask from "./Components/AddTask";
import ToDoList from "./Components/ToDoList";

export default async function Home() {
  const tasks = await getAllTodos();
  return (
    
      <main className="max-w-4xl mx-auto">
        <div className="text-center my-5 flex flex-col gap-4">
          <h1 className="text-2xl font-bold">ToDo App</h1>
          <AddTask />
        </div>
        <ToDoList tasks = {tasks}/>
      </main>
  );
}

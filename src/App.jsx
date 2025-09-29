import { useState, useEffect } from 'react'
import Navbar from './components/navbar'
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";


import './App.css'

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    let todoString = localStorage.getItem("todos");
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"));
      setTodos(todos);
    }
  }, []);

  const saveToDo = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo(" ");
    saveToDo();

  }

  const handleChang = (e) => {
    setTodo(e.target.value);
    saveToDo();
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => item.id === id);

    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
    saveToDo();
  };

  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos);
    saveToDo();
  }

  const handleDelet = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos);
    saveToDo();
  }
  return (
    <>
      <Navbar />
      <div className="md:container md:mx-auto w-full mt-10 border-2 border-gray-300 rounded-2xl p-6 bg-violet-200 min-h-[80vh] ">
        <div className='md:mx-auto md:w-1/2 w-full'>
          <h1 className='font-bold text-2xl'>Add Todo's</h1>
          <div className='my-4'>
            <input type="text p-2" value={todo} onChange={handleChang} className='border-3 border-gray-500 rounded-xl w-full py-2' />
            <button onClick={handleAdd} disabled={todo.length <= 1} className='w-full mt-2 py-1 border-1 border-gray-900 rounded-full bg-blue-300 hover:cursor-pointer hover:bg-blue-500 font-bold'>Add</button>
          </div>
        </div>
        <h1 className='font-bold text-2xl todos mx-auto w-1/2'>Your Todo's</h1>
        <div className="todos mx-auto md:w-1/2 my-4 ">
          {todos.length === 0 && <div>No Todo's</div>}
          {todos.map(items => {
            return <div key={items.id} className="todo flex justify-between my-3 ">
              <input checked={items.isCompleted}      // yeh correct hai
                onChange={handleCheckbox}
                name={items.id} type="checkbox" value={items.isCompleted} />
              <div className={items.isCompleted ? "line-through" : ""}>{items.todo}</div>
              <div className='flex'>
                <button onClick={(e) => { handleEdit(e, items.id) }} className='w-fit  p-4 border-1 border-gray-900 rounded-full gap-5 mx-2 bg-blue-300 hover:cursor-pointer hover:bg-blue-500 font-bold text-xl'><FaEdit /></button>
                <button onClick={(e) => { handleDelet(e, items.id) }} className='w-fit p-4  border-1 border-gray-900 rounded-full gap-5 mx-2 bg-blue-300 hover:cursor-pointer hover:bg-blue-500 font-bold text-xl'><MdDeleteForever /></button>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App

import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'// import './App.css'
import { v4 as uuidv4 } from 'uuid';
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";


function App() {

  const [todo, settodo] = useState("")//this is input text 
  const [todos, settodos] = useState([])//this is an array that holds all our todos
  const [showfinished, setshowfinished] = useState(true)


const [hasLoaded, setHasLoaded] = useState(false);

// Load from localStorage on first mount
useEffect(() => {
  let todoString = localStorage.getItem("todos");
  if (todoString) {
    let todos = JSON.parse(todoString);
    settodos(todos);
  }
  setHasLoaded(true); // ✅ Mark that we've finished loading
}, []);

// Save to localStorage only after initial load
useEffect(() => {
  if (hasLoaded) {
    localStorage.setItem("todos", JSON.stringify(todos));
  }
}, [todos]);



  const savetols = () => {
    localStorage.setItem("todos", JSON.stringify(todos))//this will save the todos to local storage

  }



  const handleedit = (e, id) => {
    let t = todos.filter(i => i.id == id)
    settodo(t[0].todo)//this will set the input field to the todo that is being edited
    let newtodos = todos.filter(item => {
      return item.id !== id;
    });
    settodos(newtodos)
    savetols()//this will save the todos to local storage after editing
  }

  const handledelete = (e, id) => {
    let newtodos = todos.filter(item => {
      return item.id !== id;//this will filter out the todo with the given id
    });
    settodos(newtodos)//this will update the todos state with the new array
    savetols()

  }
  const handleadd = () => {
    settodos([...todos, { id: uuidv4(), todo, isCompleted: false }])//this will add the todo to the array
    settodo("")//this will clear the input field after adding the todo
    savetols()

  }
  const handlechange = (e) => {
    settodo(e.target.value)//this will update the todo state with the input value

  }

  const handlecheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newtodos = [...todos];
    newtodos[index].isCompleted = !newtodos[index].isCompleted;//this will toggle the isCompleted state of the todo
    settodos(newtodos)
    savetols()

  }

  const togglefinished = () => {
    setshowfinished(!showfinished)//this will toggle the showfinished state
  }




  return (
    <>
      <Navbar />
      <div className=" mx-3 md:container  md:mx-auto my-5  rounded-xl  bg-indigo-200 p-5  min-h-[80vh] md:w-[35%]">
      <h1 className='font-bold text-center text-2xl'>iTask : Manage your todos at one place</h1>
        <div className="addtodo my-5 flex flex-col gap-4">
          <h2 className='text-lg font-bold'>Add a Todo</h2>

          <div className=' flex'>
            <input onChange={handlechange} value={todo} type="text " className='w-full bg-white rounded-full px-5 py-1' />
          <button onClick={handleadd} disabled={todo.length<=3} className='bg-indigo-600 cursor-pointer disabled:bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-4 text-sm font-bold py-2 mx-2'>Add</button>

          </div>
          
        </div>

        <input className='my-4' onChange={togglefinished} type="checkbox" checked={showfinished} />Show Finished 

        <h1 className='text-lg font-bold'>Your Todos</h1>
        <div className="todos">
          {todos.length === 0 && <div className='m-5'>No todos to display</div>}
          {todos.map(item => {

            return(showfinished || !item.isCompleted) && <div key={item.id} className="todo flex justify-between my-3 ">
              <div className="flex gap-5">
                <input name={item.id} onChange={handlecheckbox} type="checkbox" checked={item.isCompleted} id="" />
                <div className={item.isCompleted ? "line-through" : " "}>{item.todo}</div>

              </div>

              <div className="buttons flex h-full">
                <button onClick={(e) => { handleedit(e, item.id) }} className='bg-indigo-600 cursor-pointer hover:bg-indigo-700 text-white rounded-md p-2 text-sm font-bold py-1 mx-1'><FaEdit /></button>
                <button onClick={(e) => { handledelete(e, item.id) }} className='bg-indigo-600 cursor-pointer hover:bg-indigo-700 text-white rounded-md p-2 text-sm font-bold py-1 mx-1'><MdDelete />
</button>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App

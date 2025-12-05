import { useState,useEffect } from 'react'
import CreateTodo from './components/CreateTodo'
import Todos from './components/Todos'

function App() {
  const [todos,setTodos] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchTodos = () => {
    setError(null); // Clear previous errors
    setLoading(true); // Set loading state
    fetch("http://localhost:3000/todos")
    .then(async(res)=>{
      if(!res.ok){
        const errorData = await res.json();
        throw new Error(errorData.msg || "Failed to fetch todos");
      }
      const data = await res.json();
      setTodos(data.todos)   // storing response in state
    })
    .catch(err => {
      console.log("Error:", err);
      setError(err.message || "Failed to load todos. Please try again.");
    })
    .finally(() => {
      setLoading(false); // Clear loading state
    });
  }

  useEffect(()=>{
    fetchTodos();
  },[]); // empty array ensures fetch runs only once

  return (
    <>
      <h1 className='bg-amber-300'>HIII</h1>
      {error && <div className='bg-red-200 text-red-800 px-4 py-2 rounded mb-4'>{error}</div>}
      {loading && <div className='bg-blue-200 text-blue-800 px-4 py-2 rounded mb-4'>Loading todos...</div>}
      <CreateTodo refreshTodos={fetchTodos}/>
      <Todos todos={todos} refreshTodos={fetchTodos} loading={loading}></Todos>
    </>
  )
}

export default App

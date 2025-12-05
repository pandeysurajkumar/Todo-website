import React, { useState } from 'react'

function CreateTodo({refreshTodos}) {
    const [title,setTitle] = useState("");
    const [description,setDescription] = useState("");
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

  return (
    <div className="space-y-3">
        {error && <div className='bg-red-200 text-red-800 px-4 py-2 rounded'>{error}</div>}
        <input className='border border-black px-10 py-2 rounded ' type="text" placeholder='title' required value={title} onChange={function(e){
            const value = e.target.value;
            setTitle(value);
            setError(null); // Clear error when user types
        }}></input> <br></br>
        <input className='border border-black px-10 py-2 rounded ' type="text" placeholder='description' required value={description} onChange={function(e){
            const value = e.target.value;
            setDescription(value);
            setError(null); // Clear error when user types
        }}></input><br></br>

        <button 
            className='border border-black px-3 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors'
            disabled={loading}
            onClick={()=>{
                if(!title.trim() || !description.trim()){
                    setError("Title and description are required");
                    return;
                }
                
                setError(null);
                setLoading(true);
                
                fetch("http://localhost:3000/todo",{
                    method: "POST",
                    body: JSON.stringify({
                        title: title ,
                        description:  description,
                        completed: false
                    }),
                    headers:{ 
                        "Content-Type":"application/json"
                    }
                })
                    .then(async (res) => {
                        const data = await res.json();
                        if(!res.ok){
                            throw new Error(data.msg || "Failed to create todo");
                        }
                        alert("Todo Added");   // data added alert
                        setTitle(""); // Clear title input
                        setDescription(""); // Clear description input
                        refreshTodos(); // Refresh the todos list
                    })
                    .catch(err => {
                        console.log("Error:", err);
                        setError(err.message || "Failed to create todo. Please try again.");
                    })
                    .finally(() => {
                        setLoading(false);
                    });
            }}
        
        >
            {loading ? (
                <span className='flex items-center gap-2'>
                    <span className='inline-block w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin'></span>
                    Adding...
                </span>
            ) : (
                "Add a Todo"
            )}
        </button>
    </div>
  )
}

export default CreateTodo
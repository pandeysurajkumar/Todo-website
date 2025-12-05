import React, { useState } from 'react'

function Todos({todos, refreshTodos, loading}) {
  const [error, setError] = useState(null);
  const [loadingId, setLoadingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  if (loading && todos.length === 0) {
    return (
      <div className='mt-4'>
        <div className='text-gray-500'>Loading todos...</div>
      </div>
    );
  }

  if (!loading && todos.length === 0) {
    return (
      <div className='mt-4'>
        <div className='text-gray-500'>No todos yet. Create one above!</div>
      </div>
    );
  }

  return (
    <div className='mt-4'>
        {error && <div className='bg-red-200 text-red-800 px-4 py-2 rounded mb-4'>{error}</div>}
        {todos.map(function(todo,index){
            return <div key={index} className='mb-4 p-4 border border-gray-300 rounded'>
                <h1 className='text-xl font-bold'>{todo.title}</h1>
                <p className='text-gray-600 mb-2'>{todo.description}</p>
                <div className='flex gap-2'>
                    <button 
                        className='border border-black px-3 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors'
                        disabled={todo.completed === true || loadingId === todo._id || deletingId === todo._id}
                        onClick={() => {
                            setError(null);
                            setLoadingId(todo._id);
                            
                            fetch("http://localhost:3000/completed", {
                                method: "PUT",
                                body: JSON.stringify({
                                    id: todo._id
                                }),
                                headers: {
                                    "Content-Type": "application/json"
                                }
                            })
                            .then(async (res) => {
                                const data = await res.json();
                                if(!res.ok){
                                    throw new Error(data.msg || "Failed to update todo");
                                }
                                alert("Todo marked as completed");
                                refreshTodos(); // Refresh the todos list
                            })
                            .catch(err => {
                                console.log("Error:", err);
                                setError(err.message || "Failed to mark todo as completed. Please try again.");
                            })
                            .finally(() => {
                                setLoadingId(null);
                            });
                        }}
                    >
                        {loadingId === todo._id ? (
                            <span className='flex items-center gap-2'>
                                <span className='inline-block w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin'></span>
                                Updating...
                            </span>
                        ) : (
                            todo.completed === true ? "✓ Completed" : "Mark as Complete"
                        )}
                    </button>
                    <button 
                        className='border border-red-500 text-red-600 px-3 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-red-50 transition-colors'
                        disabled={loadingId === todo._id || deletingId === todo._id}
                        onClick={() => {
                            if(!window.confirm("Are you sure you want to delete this todo?")){
                                return;
                            }
                            
                            setError(null);
                            setDeletingId(todo._id);
                            
                            fetch("http://localhost:3000/todo", {
                                method: "DELETE",
                                body: JSON.stringify({
                                    id: todo._id
                                }),
                                headers: {
                                    "Content-Type": "application/json"
                                }
                            })
                            .then(async (res) => {
                                // Check if response is JSON
                                const contentType = res.headers.get("content-type");
                                if (!contentType || !contentType.includes("application/json")) {
                                    throw new Error("Server returned non-JSON response. Please check if the server is running.");
                                }
                                
                                const data = await res.json();
                                if(!res.ok){
                                    throw new Error(data.msg || "Failed to delete todo");
                                }
                                alert("Todo deleted successfully");
                                refreshTodos(); // Refresh the todos list
                            })
                            .catch(err => {
                                console.log("Error:", err);
                                setError(err.message || "Failed to delete todo. Please try again.");
                            })
                            .finally(() => {
                                setDeletingId(null);
                            });
                        }}
                    >
                        {deletingId === todo._id ? (
                            <span className='flex items-center gap-2'>
                                <span className='inline-block w-4 h-4 border-2 border-red-400 border-t-transparent rounded-full animate-spin'></span>
                                Deleting...
                            </span>
                        ) : (
                            "Delete"
                        )}
                    </button>
                </div>
            </div>
        })}
    </div>
  )
}

export default Todos
const express = require("express");
const { createTodo, updateTodo, deleteTodo } = require("./type");
const { todo } = require("./db");
const cors = require("cors");
const mongoose = require("mongoose");

const app= express();

app.use(express.json());
app.use(cors());
// why cors? => to allow frontend to access backend from different origin

// body{
    // title: String,
    // description: String
// }

app.post('/todo',async (req,res)=>{
    try {
        const createPayload = req.body;
        const parsedPayload = createTodo.safeParse(createPayload);
        if(!parsedPayload.success){
            res.status(411).json({
                msg: "You sent wrong input"
            })
            return;
        }
        await todo.create({
            title: createPayload.title,
            description: createPayload.description,
            completed: false
        })
        res.json({
            msg:"Todo created"
        })
    } catch (error) {
        console.error("Error creating todo:", error);
        res.status(500).json({
            msg: "Internal server error. Failed to create todo."
        })
    }

})

app.get('/todos',async (req,res)=>{
    try {
        const todos = await todo.find({})
        res.json({
            todos
        })
    } catch (error) {
        console.error("Error fetching todos:", error);
        res.status(500).json({
            msg: "Internal server error. Failed to fetch todos."
        })
    }
})

app.put('/completed', async (req,res)=>{
    try {
        const updatePayload = req.body;
        const parsedPayload = updateTodo.safeParse(updatePayload);
        if(!parsedPayload.success){
            res.status(411).json({
                msg:"You sent wrong input"
            })
            return;
        }

        // Validate ObjectId format
        if (!mongoose.Types.ObjectId.isValid(req.body.id)) {
            res.status(400).json({
                msg: "Invalid todo ID format"
            })
            return;
        }

        const result = await todo.updateOne(
            { _id: new mongoose.Types.ObjectId(req.body.id) },
            { completed: true }
        )
        
        if(result.matchedCount === 0){
            res.status(404).json({
                msg: "Todo not found"
            })
            return;
        }
        
        res.json({
            msg:"Todo marked as completed"
        })
    } catch (error) {
        console.error("Error updating todo:", error);
        res.status(500).json({
            msg: "Internal server error. Failed to update todo."
        })
    }

})

app.delete('/todo', async (req,res)=>{
    try {
        const deletePayload = req.body;
        const parsedPayload = deleteTodo.safeParse(deletePayload);
        if(!parsedPayload.success){
            res.status(411).json({
                msg:"You sent wrong input"
            })
            return;
        }

        // Validate ObjectId format
        if (!mongoose.Types.ObjectId.isValid(req.body.id)) {
            res.status(400).json({
                msg: "Invalid todo ID format"
            })
            return;
        }

        const result = await todo.deleteOne({ _id: new mongoose.Types.ObjectId(req.body.id) })
        
        if(result.deletedCount === 0){
            res.status(404).json({
                msg: "Todo not found"
            })
            return;
        }
        
        res.json({
            msg:"Todo deleted successfully"
        })
    } catch (error) {
        console.error("Error deleting todo:", error);
        res.status(500).json({
            msg: "Internal server error. Failed to delete todo."
        })
    }

})

app.listen(3000,()=>{
    console.log("Running on server 3000");
    
})

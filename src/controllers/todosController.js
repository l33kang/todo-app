import asyncHandler from 'express-async-handler'
import Todo from '../models/todosModel.js'

// Get all todos for the authenticated user
export const getTodos = asyncHandler(async (req, res) => {
    const todos = await Todo.find({ user: req.userId })
    res.status(200).json(todos)
})

// Create a new todo for the authenticated user
export const createTodo = asyncHandler(async(req, res) => {
    const {title} = req.body
    if(!title){
        res.status(400)
        throw new Error('Add a task first')
    }

    const todo = await Todo.create({
        title,
        user: req.userId
    })
    res.status(201).json(todo)
})

// Get a specific todo (only if it belongs to the user)
export const getTodoById = asyncHandler(async(req, res) => {
    const todo = await Todo.findOne({ 
        _id: req.params.id, 
        user: req.userId 
    })
    if(!todo) {
        res.status(404)
        throw new Error('Todo not found')
    }
    res.status(200).json(todo)
})

// Update a todo (only if it belongs to the user)
export const updateTodo = asyncHandler(async(req, res) => {
    const {completed} = req.body;
    const todo = await Todo.findOneAndUpdate(
        { _id: req.params.id, user: req.userId },
        { completed },
        { new: true }
    );
    if(!todo) {
        res.status(404)
        throw new Error('Todo not found')
    }
    res.status(200).json(todo)
})

// Delete a todo (only if it belongs to the user)
export const deleteTodo = asyncHandler(async(req, res) => {
    const todo = await Todo.findOneAndDelete({ 
        _id: req.params.id, 
        user: req.userId 
    })
    if(!todo) {
        res.status(404)
        throw new Error('Todo not found')
    }
    res.status(200).json({message: 'Todo deleted successfully'})
})

export default {getTodos, createTodo, getTodoById, updateTodo, deleteTodo}
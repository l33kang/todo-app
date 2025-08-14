import express from 'express'
import {getTodos, createTodo, getTodoById, updateTodo, deleteTodo} from '../controllers/todosController.js'
const router = express.Router()

//Get all todos
router.get('/', getTodos)

//create a new todo
router.post('/', createTodo)

//Get aspecific todo
router.get('/:id', getTodoById)

//Update a todo
router.patch('/:id', updateTodo)

//Delete a todo
router.delete('/:id', deleteTodo)

export default router
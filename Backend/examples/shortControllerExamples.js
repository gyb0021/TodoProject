// EXAMPLES: How to use the new error handling utilities
// These are examples showing how your controllers can be shortened

import { asyncHandler } from '../middleware/errorHandler.js';
import { ValidationError, NotFoundError, ConflictError } from '../utils/customErrors.js';
import { sendSuccess, sendCreated } from '../utils/responseHelpers.js';
import { SUCCESS_MESSAGES, ERROR_MESSAGES } from '../utils/constants.js';
import ToDo from '../model/todoModel.js';

// EXAMPLE 1: Short Create Todo Controller
export const createTodoShort = asyncHandler(async (req, res) => {
    const { title, description } = req.body;
    
    // Validation (can be moved to middleware)
    if (!title || !description) {
        throw new ValidationError(ERROR_MESSAGES.TITLE_DESCRIPTION_REQUIRED);
    }
    
    // Check for existing todo
    const existingTodo = await ToDo.findOne({ title });
    if (existingTodo) {
        throw new ConflictError(ERROR_MESSAGES.TITLE_EXISTS);
    }
    
    // Create todo
    const todo = await ToDo.create({ title, description });
    
    // Send response
    sendCreated(res, SUCCESS_MESSAGES.TODO_CREATED, todo);
});

// EXAMPLE 2: Short Get Single Todo Controller
export const getSingleTodoShort = asyncHandler(async (req, res) => {
    const { id } = req.params;
    
    const todo = await ToDo.findById(id);
    if (!todo) {
        throw new NotFoundError(ERROR_MESSAGES.TODO_NOT_FOUND);
    }
    
    sendSuccess(res, SUCCESS_MESSAGES.TODO_FETCHED, todo);
});

// EXAMPLE 3: Short Update Todo Controller
export const updateTodoShort = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { title, description } = req.body;
    
    if (!title || !description) {
        throw new ValidationError(ERROR_MESSAGES.TITLE_DESCRIPTION_REQUIRED);
    }
    
    const todo = await ToDo.findByIdAndUpdate(id, req.body, { new: true });
    if (!todo) {
        throw new NotFoundError(ERROR_MESSAGES.TODO_NOT_FOUND);
    }
    
    sendSuccess(res, SUCCESS_MESSAGES.TODO_UPDATED, todo);
});

// EXAMPLE 4: Short Delete Todo Controller
export const deleteTodoShort = asyncHandler(async (req, res) => {
    const { id } = req.params;
    
    const todo = await ToDo.findByIdAndDelete(id);
    if (!todo) {
        throw new NotFoundError(ERROR_MESSAGES.TODO_NOT_FOUND);
    }
    
    sendSuccess(res, SUCCESS_MESSAGES.TODO_DELETED);
});

// EXAMPLE 5: Short Get All Todos Controller
export const getAllTodosShort = asyncHandler(async (req, res) => {
    const todos = await ToDo.find().sort({ createdAt: -1 });
    sendSuccess(res, SUCCESS_MESSAGES.TODOS_FETCHED, todos);
});

// EXAMPLE 6: Short Search Todos Controller
export const searchTodosShort = asyncHandler(async (req, res) => {
    const { query } = req.query;
    
    if (!query) {
        throw new ValidationError(ERROR_MESSAGES.SEARCH_QUERY_REQUIRED);
    }
    
    const todos = await ToDo.find({
        $or: [
            { title: { $regex: query, $options: "i" } },
            { description: { $regex: query, $options: "i" } }
        ]
    });
    
    if (todos.length === 0) {
        throw new NotFoundError(ERROR_MESSAGES.NO_SEARCH_RESULTS);
    }
    
    sendSuccess(res, SUCCESS_MESSAGES.SEARCH_RESULTS, todos);
});

/*
COMPARISON:

OLD WAY (with try-catch):
export const createTodo = async (req, res) => {
    try {
        const { title, description } = req.body;  
        if (!title || !description) {
            return res.status(400).json({ message: "Title and description required" });
        }
        const existingTodo = await ToDo.findOne({ title });
        if (existingTodo) {
            return res.status(404).json({ message: "Title already exist" });
        }
        const todo = await ToDo.create({ title, description });
        res.status(200).json({ message: "Todo created successfully", data: todo })
    } catch (err) {
        res.status(500).json({ error: "Internal server error" });
    }
}

NEW WAY (with utilities):
export const createTodo = asyncHandler(async (req, res) => {
    const { title, description } = req.body;
    if (!title || !description) {
        throw new ValidationError("Title and description required");
    }
    const existingTodo = await ToDo.findOne({ title });
    if (existingTodo) {
        throw new ConflictError("Title already exists");
    }
    const todo = await ToDo.create({ title, description });
    sendCreated(res, "Todo created successfully", todo);
});

BENEFITS:
- 50% less code
- No repetitive try-catch blocks
- Consistent error handling
- Better error messages
- Centralized response format
*/

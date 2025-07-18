import { ValidationError } from '../utils/customErrors.js';

// Validate todo input
export const validateTodoInput = (req, res, next) => {
    const { title, description } = req.body;
    
    if (!title || !description) {
        throw new ValidationError('Title and description are required');
    }
    
    if (title.trim().length < 3) {
        throw new ValidationError('Title must be at least 3 characters long');
    }
    
    if (description.trim().length < 5) {
        throw new ValidationError('Description must be at least 5 characters long');
    }
    
    next();
};

// Validate user registration input
export const validateUserRegistration = (req, res, next) => {
    const { username, email, password } = req.body;
    
    if (!username || !email || !password) {
        throw new ValidationError('Username, email, and password are required');
    }
    
    if (username.trim().length < 3) {
        throw new ValidationError('Username must be at least 3 characters long');
    }
    
    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        throw new ValidationError('Please provide a valid email address');
    }
    
    if (password.length < 6) {
        throw new ValidationError('Password must be at least 6 characters long');
    }
    
    next();
};

// Validate user login input
export const validateUserLogin = (req, res, next) => {
    const { email, password } = req.body;
    
    if (!email || !password) {
        throw new ValidationError('Email and password are required');
    }
    
    next();
};

// Validate MongoDB ObjectId
export const validateObjectId = (req, res, next) => {
    const { id } = req.params;
    
    if (!id) {
        throw new ValidationError('ID parameter is required');
    }
    
    // MongoDB ObjectId validation regex
    const objectIdRegex = /^[0-9a-fA-F]{24}$/;
    if (!objectIdRegex.test(id)) {
        throw new ValidationError('Invalid ID format');
    }
    
    next();
};

// Validate search query
export const validateSearchQuery = (req, res, next) => {
    const { query } = req.query;
    
    if (!query) {
        throw new ValidationError('Search query is required');
    }
    
    if (query.trim().length < 2) {
        throw new ValidationError('Search query must be at least 2 characters long');
    }
    
    next();
};

# 🛠️ Error Handling Utilities

This folder contains utilities to make your backend code shorter and cleaner by eliminating repetitive try-catch blocks.

## 📁 Files Created

### 1. `middleware/errorHandler.js`
- **`asyncHandler`**: Wraps async functions to catch errors automatically
- **`globalErrorHandler`**: Centralized error handling middleware
- **`notFoundHandler`**: Handles 404 errors for undefined routes

### 2. `utils/customErrors.js`
- **`AppError`**: Base error class
- **`ValidationError`**: For validation errors (400)
- **`NotFoundError`**: For not found errors (404)
- **`UnauthorizedError`**: For unauthorized access (401)
- **`ForbiddenError`**: For forbidden access (403)
- **`ConflictError`**: For duplicate entries (409)

### 3. `utils/responseHelpers.js`
- **`sendSuccess`**: Standard success response
- **`sendError`**: Standard error response
- **`sendCreated`**: For created resources (201)
- **`sendPaginatedResponse`**: For paginated data

### 4. `middleware/validation.js`
- **`validateTodoInput`**: Validates todo creation/update
- **`validateUserRegistration`**: Validates user registration
- **`validateUserLogin`**: Validates user login
- **`validateObjectId`**: Validates MongoDB ObjectIds

### 5. `utils/constants.js`
- Status codes, success messages, error messages, validation rules

## 🚀 How to Use

### Step 1: Add to server.js
```javascript
import { globalErrorHandler, notFoundHandler } from './middleware/errorHandler.js';

// Add these AFTER your routes
app.use(notFoundHandler);
app.use(globalErrorHandler);
```

### Step 2: Update your controllers
```javascript
// OLD WAY (Long)
export const createTodo = async (req, res) => {
    try {
        const { title, description } = req.body;
        if (!title || !description) {
            return res.status(400).json({ message: "Required fields missing" });
        }
        const todo = await ToDo.create({ title, description });
        res.status(200).json({ message: "Success", data: todo });
    } catch (err) {
        res.status(500).json({ error: "Internal server error" });
    }
}

// NEW WAY (Short)
import { asyncHandler } from '../middleware/errorHandler.js';
import { ValidationError } from '../utils/customErrors.js';
import { sendCreated } from '../utils/responseHelpers.js';

export const createTodo = asyncHandler(async (req, res) => {
    const { title, description } = req.body;
    if (!title || !description) {
        throw new ValidationError("Title and description required");
    }
    const todo = await ToDo.create({ title, description });
    sendCreated(res, "Todo created successfully", todo);
});
```

### Step 3: Update your routes (optional)
```javascript
import { validateTodoInput, validateObjectId } from '../middleware/validation.js';

router.route("/create").post(
    isAuthenticated, 
    restrictTo(Role.User), 
    validateTodoInput,  // Add validation middleware
    createTodo
);

router.route("/:id").get(
    validateObjectId,   // Add ID validation
    isAuthenticated, 
    singleTodo
);
```

## 📊 Benefits

- **50-70% less code** in controllers
- **No repetitive try-catch blocks**
- **Consistent error handling** across the app
- **Better error messages** for users
- **Centralized response format**
- **Automatic validation** with middleware
- **Type-specific errors** for better debugging

## 🔄 Migration Strategy

1. **Don't change existing code yet** - these are utilities
2. **Test the utilities** with one controller first
3. **Gradually migrate** controllers one by one
4. **Add validation middleware** to routes
5. **Update server.js** to use global error handler

## 📝 Examples

Check `examples/shortControllerExamples.js` for complete examples of how to use these utilities.

Your controllers will go from 15-20 lines to 5-8 lines! 🎉

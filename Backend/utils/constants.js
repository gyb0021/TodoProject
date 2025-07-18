// HTTP Status Codes
export const STATUS_CODES = {
    OK: 200,
    CREATED: 201,
    NO_CONTENT: 204,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL_SERVER_ERROR: 500
};

// Success Messages
export const SUCCESS_MESSAGES = {
    TODO_CREATED: 'Todo created successfully',
    TODO_UPDATED: 'Todo updated successfully',
    TODO_DELETED: 'Todo deleted successfully',
    TODO_FETCHED: 'Todo fetched successfully',
    TODOS_FETCHED: 'Todos fetched successfully',
    USER_REGISTERED: 'User registered successfully',
    USER_LOGIN: 'User logged in successfully',
    USER_UPDATED: 'User updated successfully',
    USER_DELETED: 'User deleted successfully',
    PROFILE_FETCHED: 'Profile fetched successfully',
    SEARCH_RESULTS: 'Search results fetched successfully'
};

// Error Messages
export const ERROR_MESSAGES = {
    TITLE_REQUIRED: 'Title is required',
    DESCRIPTION_REQUIRED: 'Description is required',
    TITLE_DESCRIPTION_REQUIRED: 'Title and description are required',
    TITLE_EXISTS: 'Title already exists',
    TODO_NOT_FOUND: 'Todo not found',
    USER_NOT_FOUND: 'User not found',
    EMAIL_EXISTS: 'Email already exists',
    USERNAME_EXISTS: 'Username already exists',
    INVALID_CREDENTIALS: 'Invalid email or password',
    PASSWORD_MISMATCH: 'Password does not match',
    TOKEN_NOT_FOUND: 'Token not found',
    INVALID_TOKEN: 'Invalid token',
    TOKEN_EXPIRED: 'Token has expired',
    ACCESS_DENIED: 'Access denied',
    PERMISSION_DENIED: 'You do not have permission to perform this action',
    INTERNAL_ERROR: 'Internal server error',
    VALIDATION_ERROR: 'Validation error',
    INVALID_ID: 'Invalid ID format',
    SEARCH_QUERY_REQUIRED: 'Search query is required',
    NO_SEARCH_RESULTS: 'No results found for this search'
};

// User Roles
export const USER_ROLES = {
    ADMIN: 'admin',
    USER: 'user'
};

// Validation Rules
export const VALIDATION_RULES = {
    MIN_USERNAME_LENGTH: 3,
    MIN_PASSWORD_LENGTH: 6,
    MIN_TITLE_LENGTH: 3,
    MIN_DESCRIPTION_LENGTH: 5,
    MIN_SEARCH_LENGTH: 2
};

// Pagination Defaults
export const PAGINATION = {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 10,
    MAX_LIMIT: 100
};

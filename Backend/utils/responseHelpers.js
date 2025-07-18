// Success response helper
export const sendSuccess = (res, message, data = null, statusCode = 200) => {
    const response = {
        success: true,
        message
    };

    if (data !== null) {
        response.data = data;
    }

    res.status(statusCode).json(response);
};

// Error response helper
export const sendError = (res, message, statusCode = 500, errors = null) => {
    const response = {
        success: false,
        message
    };

    if (errors) {
        response.errors = errors;
    }

    res.status(statusCode).json(response);
};

// Paginated response helper
export const sendPaginatedResponse = (res, message, data, pagination, statusCode = 200) => {
    res.status(statusCode).json({
        success: true,
        message,
        data,
        pagination: {
            currentPage: pagination.page,
            totalPages: pagination.totalPages,
            totalItems: pagination.totalItems,
            itemsPerPage: pagination.limit,
            hasNextPage: pagination.page < pagination.totalPages,
            hasPrevPage: pagination.page > 1
        }
    });
};

// Created response helper (201)
export const sendCreated = (res, message, data = null) => {
    sendSuccess(res, message, data, 201);
};

// No content response helper (204)
export const sendNoContent = (res) => {
    res.status(204).send();
};

// Validation error response helper
export const sendValidationError = (res, errors) => {
    sendError(res, 'Validation failed', 400, errors);
};

/**
 * Success Response
 * @param {any} data - The response data
 * @param {string} message - Success message
 * @param {number} statusCode - HTTP status code (default: 200)
 */
function successResponse(data, message = "Success", statusCode = 200) {
  return {
    success: true,
    statusCode,
    message,
    data,
  };
}

/**
 * Error Response
 * @param {string} message - Error message
 * @param {number} statusCode - HTTP status code (default: 500)
 * @param {any} errors - Optional error details (validation, stack, etc.)
 */
function errorResponse(message = "Error", statusCode = 500, errors = null) {
  return {
    success: false,
    statusCode,
    message,
    errors,
  };
}

module.exports = { successResponse, errorResponse };

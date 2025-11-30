// backend/middleware/errorMiddleware.js

// Handles requests for routes that don't exist (404)
const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

// Global error handler that catches all errors passed by 'next(error)'
const errorHandler = (err, req, res, next) => {
  // If the status code is still 200, it means an error occurred in a successful route.
  // Set it to 500 (Internal Server Error).
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;

  res.status(statusCode).json({
    message: message,
    // Show the error stack only if we are not in production
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

export { notFound, errorHandler };

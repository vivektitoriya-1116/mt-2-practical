// 6. Turn errors into proper HTTP status codes.
// Express 5 sends errors thrown inside async routes here automatically.
function errorHandler(err, req, res, next) {
  // Schema validation failed
  if (err.name === 'ValidationError') {
    const errors = {};
    for (const field in err.errors) {
      errors[field] = err.errors[field].message;
    }
    return res.status(400).json({ message: 'Validation failed', errors });
  }

  // The id in the URL is not a valid MongoDB ObjectId
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid student id' });
  }

  // Unique index violation: rollNo is already taken
  if (err.code === 11000) {
    return res.status(409).json({ message: 'rollNo already exists' });
  }

  // Broken JSON in the request body
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Request body is not valid JSON' });
  }

  // Other client errors raised by Express (for example, body too large)
  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ message: err.message });
  }

  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
}

module.exports = errorHandler;

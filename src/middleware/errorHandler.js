const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || 'Internal server error';

  const errorBody = { message };

  if (err.details) {
    errorBody.details = err.details;
  }

  res.status(status).json({ error: errorBody });
};

module.exports = errorHandler;
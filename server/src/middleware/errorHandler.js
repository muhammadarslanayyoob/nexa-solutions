export function notFoundHandler(req, res) {
  res.status(404).json({
    error: { message: `Route not found: ${req.method} ${req.path}` },
  });
}

// Express recognises error handlers by their 4 parameters, so `next`
// must stay in the signature even though we don't call it here.
export function errorHandler(err, req, res, next) {
  // If a response has already started, Express must handle it
  if (res.headersSent) {
    return next(err);
  }

  const status = err.status ?? err.statusCode ?? 500;
  const isClientError = status >= 400 && status < 500;

  let message;
  if (err.type === 'entity.parse.failed') {
    message = 'Request body is not valid JSON';
  } else if (isClientError) {
    message = err.message;
  } else {
    // Never expose internal error details to the client
    console.error(err);
    message = 'Internal server error';
  }

  res.status(status).json({ error: { message } });
}
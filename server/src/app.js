import express from 'express';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

export function createApp() {
  const app = express();

  // Parse JSON request bodies into req.body (reject anything over 10 KB)
  app.use(express.json({ limit: '10kb' }));

  // Health check: lets us (and later, the server) confirm the API is alive
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // Order matters: these two must come after every route
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
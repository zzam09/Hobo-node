import { Hono } from 'hono';

export function registerRoutes(app: Hono) {
  app.get('/', (c) => c.json({ message: 'zamproject-backend is running' }));

  app.get('/health', (c) => c.json({ status: 'ok', timestamp: new Date().toISOString() }));
}

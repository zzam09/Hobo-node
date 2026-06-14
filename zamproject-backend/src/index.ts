import 'dotenv/config';
import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { registerMiddleware } from './middleware/index.js';
import { registerRoutes } from './routes/index.js';

const app = new Hono();

registerMiddleware(app);
registerRoutes(app);

const port = Number(process.env.PORT) || 3000;

console.log(`Server running on http://localhost:${port}`);

serve({ fetch: app.fetch, port });

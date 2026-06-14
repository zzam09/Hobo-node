import { Hono } from 'hono';
import { logger } from 'hono/logger';
import { cors } from 'hono/cors';

export function registerMiddleware(app: Hono) {
  app.use('*', logger());
  app.use('*', cors());
}

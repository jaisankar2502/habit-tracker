import cors from '@fastify/cors';
import Fastify from 'fastify';

export function buildApp() {
  const app = Fastify({
    logger: true
  });

  app.register(cors, {
    origin: true
  });

  app.get('/health', async () => {
    return {
      status: 'ok',
      service: 'habit-tracker-api'
    };
  });

  app.get('/api/habits', async () => {
    return {
      habits: [
        {
          id: 1,
          name: 'Drink water',
          streak: 4,
          completedToday: true
        },
        {
          id: 2,
          name: 'Read for 20 minutes',
          streak: 2,
          completedToday: false
        }
      ]
    };
  });

  return app;
}

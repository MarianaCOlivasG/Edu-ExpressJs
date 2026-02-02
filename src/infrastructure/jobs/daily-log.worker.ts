

import { Worker } from 'bullmq';
import { redis } from '../../presentation/redis';

export const dailyLogWorker = new Worker(
  'daily-log-queue',
  async () => {
    console.log('Tarea diaria ejecutada');
  },
  {
    connection: redis,
  }
);

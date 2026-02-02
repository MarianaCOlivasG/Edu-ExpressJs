

import { Queue } from 'bullmq';
import { redis } from '../../presentation/redis';

export const dailyJobQueue = new Queue('daily-log-queue', {
  connection: redis,
});

export const emailJobQueue = new Queue('email-job-queue', {
  connection: redis,
});


import Redis from 'ioredis';
import { envs } from '../config/envs';

export const redis = new Redis({
  host: envs.REDIS_HOST,
  port: envs.REDIS_PORT,
  username: envs.REDIS_USER,
  password: envs.REDIS_PASSWORD,
  maxRetriesPerRequest: null,
});

redis.on('connect', () => {
  console.log('Redis connected');
});

redis.on('error', (err) => {
  console.error('Redis error', err);
});

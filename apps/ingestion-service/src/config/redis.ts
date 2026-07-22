import Redis from 'ioredis';

let redis: Redis;

export const connect = () => {
  redis = new Redis(process.env.REDIS_URL as string);

  redis.on('error', (err) => {
    console.error('[ioredis] Background Connection Error:', err.message);
  });

  redis.on('connect', () => {
    console.log('Redis client initiated connection to the server.');
  });
};

export { redis };
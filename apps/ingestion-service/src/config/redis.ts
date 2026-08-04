import Redis from 'ioredis';

let redis: Redis;
export const connect = async () => {
  redis = new Redis({
    maxRetriesPerRequest: 3,
    host: process.env.REDIS_HOST,
    port: Number(process.env.REDIS_PORT),
    lazyConnect: true,
  });
  
  redis.connect();


  redis.on('error', (err) => {
    console.error('[ioredis] Background Connection Error:', err);
  });

  redis.on('connect', () => {
    console.log('Redis client initiated connection to the server.');
  });
};

export { redis };
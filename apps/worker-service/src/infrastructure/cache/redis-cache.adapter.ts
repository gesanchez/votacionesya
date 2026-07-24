import { ICacheClient, ICachePipeline } from '@votacionesya/types';
import { redis } from '../../config/redis';

// 1. Concrete Pipeline Implementation
class RedisPipelineAdapter implements ICachePipeline {
  // We use the ReturnType of redis.multi() which is the type for pipelines/multi
  private internalPipeline: ReturnType<typeof redis.multi>;

  constructor() {
    this.internalPipeline = redis.multi();
  }
  sadd(key: string, ...members: string[]): ICachePipeline {
    this.internalPipeline.sadd(key, ...members);
    return this;
  }
  smembers(key: string): ICachePipeline {
    this.internalPipeline.smembers(key);
    return this;
  }
  incrBy(key: string, value: number): ICachePipeline {
    this.internalPipeline.incrby(key, value);
    return this;
  }
  hincrby(key: string, field: string, value: number): ICachePipeline {
    this.internalPipeline.hincrby(key, field, value);
    return this;
  }

  set(key: string, value: string, ttlSeconds: number): ICachePipeline {
    this.internalPipeline.set(key, value, { EX: ttlSeconds });
    return this; // Allows method chaining (.set().delete())
  }

  delete(key: string): ICachePipeline {
    this.internalPipeline.del(key);
    return this;
  }

  async exec(): Promise<void> {
    // Executes all queued commands in a single network round-trip
    await this.internalPipeline.exec();
  }
}


export class RedisCacheAdapter implements ICacheClient {
  async sadd(key: string, ...members: string[]): Promise<number> {
    return redis.sadd(key, ...members);
  }
  async incrBy(key: string, value: number): Promise<number> {
    return redis.incrby(key, value);
  }
  async hincrby(key: string, field: string, value: number): Promise<number> {
    return redis.hincrby(key, field, value);
  }
  async get(key: string): Promise<string | null> {
    return redis.get(key);
  }

  async set(key: string, value: string, ttlSeconds: number): Promise<void> {
    await redis.set(key, value, { EX: ttlSeconds });
  }

  async delete(key: string): Promise<void> {
    await redis.del(key);
  }

  async smembers(key: string): Promise<string[]> {
    return redis.smembers(key);
  }

  pipeline(): ICachePipeline {
    return new RedisPipelineAdapter();
  }
}
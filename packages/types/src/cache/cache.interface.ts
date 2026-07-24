export interface ICacheClient {
  get(key: string): Promise<string | null>;
  incrBy(key: string, value: number): Promise<number>;
  hincrby(key: string, field: string, value: number): Promise<number>;
  set(key: string, value: string, ttlSeconds: number): Promise<void>;
  smembers(key: string): Promise<string[]>;
  sadd(key: string, ...members: string[]): Promise<number>;
  delete(key: string): Promise<void>;
  pipeline(): ICachePipeline;
}

export interface ICachePipeline {
  set(key: string, value: string, ttlSeconds: number): ICachePipeline;
  incrBy(key: string, value: number): ICachePipeline
  hincrby(key: string, field: string, value: number): ICachePipeline;
  delete(key: string): ICachePipeline;
  smembers(key: string): ICachePipeline;
  sadd(key: string, ...members: string[]): ICachePipeline;
  // You can add more pipeline methods here if needed, like hset, sadd, etc.
  exec(): Promise<void>;
}
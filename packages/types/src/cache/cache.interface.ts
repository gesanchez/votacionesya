export interface ICacheClient {
  get(key: string): Promise<string | null>;
  incrBy(key: string, value: number): Promise<number>;
  hincrby(key: string, field: string, value: number): Promise<number>;
  set(key: string, value: string, ttlSeconds: number): Promise<void>;
  delete(key: string): Promise<void>;
  pipeline(): ICachePipeline;
}

export interface ICachePipeline {
  set(key: string, value: string, ttlSeconds: number): ICachePipeline;
  incrBy(key: string, value: number): ICachePipeline
  hincrby(key: string, field: string, value: number): ICachePipeline;
  delete(key: string): ICachePipeline;
  // You can add more pipeline methods here if needed, like hset, sadd, etc.
  exec(): Promise<void>;
}
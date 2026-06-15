import Redis from 'ioredis';
import { VotingResultEvent } from '@votacionesya/types';
import { VoteCache } from '../domain/Interfaces';

export class RedisVoteCache implements VoteCache {
  private redis: Redis;

  constructor(url: string) {
    this.redis = new Redis(url);
  }

  async incrementCounts(vote: VotingResultEvent): Promise<void> {
    try {
      const pipeline = this.redis.pipeline();
      pipeline.hincrby('votes:total', vote.candidateId, 1);
      pipeline.hincrby(`votes:region:${vote.region}`, vote.candidateId, 1);
      pipeline.incr('votes:count');
      await pipeline.exec();
    } catch (error) {
      console.error('Redis: Cache update failed', error);
    }
  }
}

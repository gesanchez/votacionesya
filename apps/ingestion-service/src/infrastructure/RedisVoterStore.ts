import Redis from 'ioredis';
import { VoterStore } from '../domain/VoterStore';
import { RepositoryContants } from '../config/RepositoryConstants';

export class RedisVoterStore implements VoterStore {
  private redis: Redis;

  constructor(url: string) {
    this.redis = new Redis(url);
  }

  async hasVoted(voterId: string): Promise<boolean> {
    const exists = await this.redis.exists(`voted:${voterId}`);
    return exists === 1;
  }

  async markAsVoted(voterId: string): Promise<void> {
    // Set with TTL (e.g., 24 hours to cover the voting period)
    await this.redis.set(`${RepositoryContants.MACHINE_VOTED}:${voterId}`, '1', 'EX', 86400);
  }
}

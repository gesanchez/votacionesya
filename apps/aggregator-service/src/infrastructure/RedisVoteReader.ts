import Redis from 'ioredis';
import { VotingResults, CandidateResult, RegionResult } from '@votacionesya/types';
import { VoteReader } from '../domain/Interfaces';

export class RedisVoteReader implements VoteReader {
  private redis: Redis;
  private readonly regions = ['North', 'South', 'East', 'West'];

  constructor(url: string) {
    this.redis = new Redis(url);
  }

  async getCurrentResults(): Promise<VotingResults> {
    const totalVotesStr = await this.redis.get('votes:count');
    const totalVotes = parseInt(totalVotesStr || '0', 10);

    const overallData = await this.redis.hgetall('votes:total');
    const overall: CandidateResult[] = Object.entries(overallData).map(([candidateId, count]) => ({
      candidateId,
      count: parseInt(count, 10),
    }));

    const byRegion: RegionResult[] = await Promise.all(this.regions.map(async (region) => {
      const regionData = await this.redis.hgetall(`votes:region:${region}`);
      const candidates: CandidateResult[] = Object.entries(regionData).map(([candidateId, count]) => ({
        candidateId,
        count: parseInt(count, 10),
      }));
      return { region, candidates };
    }));

    return {
      totalVotes,
      lastUpdated: new Date().toISOString(),
      overall,
      byRegion,
    };
  }
}

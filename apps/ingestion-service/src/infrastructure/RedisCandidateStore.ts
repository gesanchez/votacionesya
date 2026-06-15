import Redis from 'ioredis';
import { CandidateStore } from '../domain/CandidateStore';
import { RepositoryContants } from '../config/RepositoryConstants';

/**
 * RedisCandidateStore
 *
 * Uses a Redis Set to store valid candidate IDs.
 * - SADD to seed candidates at startup (idempotent).
 * - SISMEMBER for O(1) per-candidate validation.
 * - SMISMEMBER (pipeline) to validate all candidates in a single round-trip.
 *
 * Why Redis over DB per-request:
 *   Candidates are a small, static dataset during an election.
 *   A Redis Set avoids DB roundtrips on every high-throughput submission.
 *   The set is seeded from Postgres at startup, keeping DB as the source of truth.
 */
export class RedisCandidateStore implements CandidateStore {
  private redis: Redis;

  constructor(url: string) {
    this.redis = new Redis(url, {
      // Suppress unhandled error events — connection errors are handled at startup
      lazyConnect: false,
    });
  }

  async seed(candidateIds: string[]): Promise<void> {
    if (candidateIds.length === 0) return;
    // SADD is idempotent — safe to call on restart
    await this.redis.sadd(RepositoryContants.CANDIDATES_VALID, ...candidateIds);
    console.log(`CandidateStore: seeded ${candidateIds.length} candidate(s) into Redis`);
  }

  async validateAll(candidateIds: string[]): Promise<{ valid: boolean; unknown: string[] }> {
    if (candidateIds.length === 0) {
      return { valid: true, unknown: [] };
    }

    // Pipeline all SISMEMBER checks in a single round-trip
    const pipeline = this.redis.pipeline();
    console.log(candidateIds)
    for (const id of candidateIds) {
      pipeline.sismember(RepositoryContants.CANDIDATES_VALID, id);
    }

    const results = await pipeline.exec();
    const unknown: string[] = [];

    results?.forEach(([err, isMember], index) => {
      if (err || isMember === 0) {
        unknown.push(candidateIds[index]);
      }
    });

    return { valid: unknown.length === 0, unknown };
  }
}

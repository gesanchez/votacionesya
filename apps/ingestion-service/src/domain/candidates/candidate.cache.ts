import { CandidateRepository, CandidateValidation } from './candidate.repository';
import { RedisCacheAdapter } from '../../infrastructure/cache/redis-cache.adapter';
import { Candidate, CacheKeys } from '@votacionesya/types';


export class CandidateCacheRepository implements CandidateRepository {
  private cache: RedisCacheAdapter;
  private db: CandidateRepository;
  constructor(cache: RedisCacheAdapter, db: CandidateRepository) {
    this.cache = cache;
    this.db = db;
  }

  async getAllByElectionActive(): Promise<Candidate[]> {
    const cacheCandidates = await this.cache.smembers(CacheKeys.CANDIDATES_VALID);
    if (cacheCandidates.length > 0) {
      return cacheCandidates.map((str) => JSON.parse(str) as Candidate);
    }

    const candidates = await this.db.getAllByElectionActive();                                                                                                                   
    await this.cache.sadd(CacheKeys.CANDIDATES_VALID, ...candidates.map(c => JSON.stringify(c)));                                                                                                                                                                                                 
    return candidates;
  }


  async areValidAll(candidateIds: string[]): Promise<CandidateValidation> {
    const candidates = await this.getAllByElectionActive();

    if (candidates.length === candidateIds.length) {
      return { valid: true, unknown: [] };
    }
    const unknown = candidateIds.filter(id => !candidates.some(c => c.id === id));
    return { valid: false, unknown };
  }
}
import { VoteEvent } from '@votacionesya/types';

export interface VoteRepository {
  saveMany(votes: VoteEvent[]): Promise<void>;
}

export interface VoteCache {
  incrementCounts(vote: VoteEvent): Promise<void>;
}

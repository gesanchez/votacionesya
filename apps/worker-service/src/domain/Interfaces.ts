import { VotingResultEvent  } from '@votacionesya/types';

export interface VoteRepository {
  saveVoteResult(votes: VotingResultEvent[]): Promise<void>;
}

export interface VoteCache {
  incrementCounts(vote: VotingResultEvent): Promise<void>;
}

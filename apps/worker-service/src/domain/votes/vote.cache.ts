import { VotingResultEvent } from "@votacionesya/types";
import { VoteRepository } from "./vote.repository";
import { ICacheClient, CacheKeys } from '@votacionesya/types';

export class VoteCacheRepository implements VoteRepository {
  constructor(
    private dbRepo: VoteRepository,
    private cache: ICacheClient,
  ) {}

  async saveVoteResult(votes: VotingResultEvent[]): Promise<void> {
    await this.dbRepo.saveVoteResult(votes);
    await this.savingTotalVotes(votes);  
  }

  private async savingTotalVotes(votes: VotingResultEvent[]) {
    const pipeline = this.cache.pipeline();
    votes.forEach((vote) => {
      vote.votes.forEach((vote2) => {
        pipeline.hincrby(CacheKeys.VOTES_CANDIDATES_TOTAL, vote2.candidateId, vote2.votes);
      });
      pipeline.incrBy(CacheKeys.TOTAL, vote.totalVoters);
      pipeline.incrBy(CacheKeys.VOTES_BLANK, vote.blankVotes);
      pipeline.incrBy(CacheKeys.VOTES_NULLABLE, vote.nullVotes);
    });
    pipeline.exec();
  }
}

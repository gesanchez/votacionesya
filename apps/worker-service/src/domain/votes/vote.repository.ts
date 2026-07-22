import { VotingResultEvent } from "@votacionesya/types";

export interface VoteRepository {
  saveVoteResult(votes: VotingResultEvent[]): Promise<void>;
}
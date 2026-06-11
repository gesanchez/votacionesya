import { VotingResultEvent } from '../validations/voteResult';

export interface VoteQueue {
  enqueue(vote: VotingResultEvent): Promise<void>;
  initialize(): Promise<void>;
}

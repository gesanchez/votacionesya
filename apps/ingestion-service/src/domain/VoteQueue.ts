import { VotingResultEvent } from '../models/VotationResultEvent';

export interface VoteQueue {
  enqueue(vote: VotingResultEvent): Promise<void>;
  initialize(): Promise<void>;
}

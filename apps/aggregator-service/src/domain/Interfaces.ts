import { VotingResults } from '@votacionesya/types';

export interface VoteReader {
  getCurrentResults(): Promise<VotingResults>;
}

export interface ResultPublisher {
  publish(results: VotingResults): Promise<void>;
  initialize(): Promise<void>;
}

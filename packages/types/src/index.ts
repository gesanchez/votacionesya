import { z } from 'zod';

export const VoteSchema = z.object({
  voterId: z.string().min(1),
  candidateId: z.string().min(1),
  region: z.string().min(1),
});

export type Vote = z.infer<typeof VoteSchema>;

/**
 * VoteEvent Class
 * Ensures consistent hidden class in V8 for high-performance property access.
 */
export class VoteEvent {
  public id: string;
  public voterId: string;
  public candidateId: string;
  public region: string;
  public timestamp: string;

  constructor(vote: Vote, id: string, timestamp: string) {
    this.id = id;
    this.voterId = vote.voterId;
    this.candidateId = vote.candidateId;
    this.region = vote.region;
    this.timestamp = timestamp;
  }

  toJSON() {
    return {
      id: this.id,
      voterId: this.voterId,
      candidateId: this.candidateId,
      region: this.region,
      timestamp: this.timestamp,
    };
  }
}

export interface CandidateResult {
  candidateId: string;
  count: number;
}

export interface RegionResult {
  region: string;
  candidates: CandidateResult[];
}

export interface VotingResults {
  totalVotes: number;
  lastUpdated: string;
  overall: CandidateResult[];
  byRegion: RegionResult[];
}

export * from './VotationResultEvent';
export * from './logger';
export * from './cache';
export * from './candidate';
export * from './messaging';
import { Candidate } from '@votacionesya/types';

export interface CandidateValidation {
  valid: boolean;
  unknown: string[];
}

export interface CandidateRepository {
  getAllByElectionActive(): Promise<Candidate[]>;
  areValidAll(candidateIds: string[]): Promise<CandidateValidation>;
}
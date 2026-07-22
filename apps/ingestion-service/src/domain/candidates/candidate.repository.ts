import { Candidate } from '@prisma/client';

export interface CandidateRepository {
  getAllElectionActive(): Promise<Candidate[]>;
}
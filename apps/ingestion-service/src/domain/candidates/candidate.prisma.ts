import { CandidateRepository } from './candidate.repository';
import { PrismaClient, Candidate } from '@prisma/client';

export class CandidatePrismaRepository implements CandidateRepository {
  private db: PrismaClient;
  constructor(client: PrismaClient) {
    this.db = client;
  }

  async getAllElectionActive(): Promise<Candidate[]> {
    return this.db.candidate.findMany({
      where: {
        elections: {
          some: {
            isActive: true,
          }
        },
      },
    });
  }
}
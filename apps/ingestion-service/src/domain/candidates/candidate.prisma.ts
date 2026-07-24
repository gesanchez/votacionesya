import { CandidateRepository, CandidateValidation } from './candidate.repository';
import { PrismaClient } from '@prisma/client';
import { Candidate } from '@votacionesya/types';

export class CandidatePrismaRepository implements CandidateRepository {
  private db: PrismaClient;
  constructor(client: PrismaClient) {
    this.db = client;
  }

  async getAllByElectionActive(): Promise<Candidate[]> {
    const candidates = await this.db.candidate.findMany({
      where: {
        elections: {
          some: {
            isActive: true,
          }
        },
      },
    });
    return candidates.map((c) => {
      return {
        id: c.id,
        name: c.name,
        createdAt: c.createdAt.toDateString(),
        party: c.party,
      } as Candidate
    })
  }
  async areValidAll(candidateIds: string[]): Promise<CandidateValidation> {
    const candidates = await this.db.candidate.findMany({
      where: {
        id: {
          in: candidateIds,
        },
      },
    });
    if (candidates.length === candidateIds.length) {
      return { valid: true, unknown: [] };
    }
    candidates[0].createdAt
    const unknown = candidateIds.filter(id => !candidates.some(c => c.id === id));
    return { valid: false, unknown };
  }
}
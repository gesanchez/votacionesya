import { PrismaClient } from '@prisma/client';
import { VoteEvent } from '@votacionesya/types';
import { VoteRepository } from '../domain/Interfaces';

export class PrismaVoteRepository implements VoteRepository {
  private prisma = new PrismaClient();

  async saveMany(votes: VoteEvent[]): Promise<void> {
    await this.prisma.vote.createMany({
      data: votes.map((v) => ({
        id: v.id,
        voterId: v.voterId,
        candidateId: v.candidateId,
        region: v.region,
        timestamp: new Date(v.timestamp),
      })),
      skipDuplicates: true,
    });
  }
}

import { prisma } from '@votacionesya/database';

/**
 * PrismaCandidateLoader
 * Fetches the canonical list of candidate IDs from PostgreSQL.
 * Used once at startup to seed the Redis CandidateStore.
 */
export class PrismaCandidateLoader {
  private prisma = prisma;

  constructor() {
  }

  async loadAllIds(): Promise<string[]> {
    const candidates = await this.prisma.candidate.findMany({
      select: { id: true },
    });
    return candidates.map((c) => c.id);
  }
}

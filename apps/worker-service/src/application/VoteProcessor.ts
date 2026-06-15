import { VotingResultEvent } from '@votacionesya/types';
import { VoteRepository, VoteCache } from '../domain/Interfaces';

export class VoteProcessor {
  private dbBuffer: { event: VotingResultEvent; receipt: string }[] = [];
  private readonly dbBatchSize = 50;
  private readonly flushInterval = 2000;

  constructor(
    private repository: VoteRepository,
    private cache: VoteCache,
    private onDelete: (receipts: string[]) => Promise<void>
  ) {
    setInterval(() => this.flush(), this.flushInterval);
  }

  async process(vote: VotingResultEvent, receipt: string): Promise<void> {
    // 1. Immediate cache update
    await this.cache.incrementCounts(vote);

    // 2. Buffer for DB persistence
    this.dbBuffer.push({ event: vote, receipt });

    if (this.dbBuffer.length >= this.dbBatchSize) {
      setImmediate(() => this.flush());
    }
  }

  private async flush(): Promise<void> {
    if (this.dbBuffer.length === 0) return;

    const currentBatch = [...this.dbBuffer];
    this.dbBuffer = [];

    try {
      await this.repository.saveVoteResult(currentBatch.map(b => b.event));
      await this.onDelete(currentBatch.map(b => b.receipt));
      console.log(`Worker: Persisted ${currentBatch.length} votes to DB`);
    } catch (error) {
      console.error('Worker: DB batch persistence failed', error);
      // Recovery logic here...
    }
  }
}

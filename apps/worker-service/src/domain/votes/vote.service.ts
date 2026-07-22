import { VoteRepository } from "./vote.repository";
import { VotingResultEvent, ILogger } from "@votacionesya/types";

export class VoteService {
  private readonly dbBatchSize = 50;
  private readonly flushInterval = 2000;
  private dbBuffer: Array<{ payload: VotingResultEvent; ack: () => Promise<void> }> = []; 
  constructor(
    private voteRepository: VoteRepository,
    private logger: ILogger,
  ) {
    setInterval(() => this.flush(), this.flushInterval);
  }

  async processVote(payload: VotingResultEvent, ack: () => Promise<void>) {
    this.dbBuffer.push({ payload, ack });
    if (this.dbBuffer.length >= this.dbBatchSize) {
      setImmediate(() => this.flush());
    }
  }

  async flush(): Promise<void> {
    if (this.dbBuffer.length === 0) return;

    const currentBatch = [...this.dbBuffer];
    this.dbBuffer = [];

    try {
      await this.voteRepository.saveVoteResult(currentBatch.map(b => b.payload));
      await Promise.all(currentBatch.map(b => b.ack()));
      this.logger.info(`Worker: Persisted ${currentBatch.length} votes to DB`);
    } catch (error) {
      this.logger.error({ error, batch: currentBatch }, "Persistence failed");
    }
  }
}

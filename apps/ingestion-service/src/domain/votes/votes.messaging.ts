import { VoteMessaging } from "./vote.repository";
import { IMessage, IMessaging, VotingResultEvent } from "@votacionesya/types";

export class VoteMessagingRepository implements VoteMessaging {
  private client: IMessaging;
  private buffer: IMessage[] = [];
  private readonly batchSize = 10;
  private readonly flushInterval = 1000;
  constructor(private message: IMessaging) {
    this.client = message;

    setInterval(() => this.flush(), this.flushInterval);
  } 

  async send(payload: VotingResultEvent): Promise<void> {
    this.buffer.push({
      id: payload.id,
      body: JSON.stringify(payload),
    });

    if (this.buffer.length >= this.batchSize) {
      setImmediate(() => this.flush());
    }
  }

  private async flush(): Promise<void> {
    if (this.buffer.length === 0) {
      return;
    }

    const currentBatch = [...this.buffer];
    this.buffer = [];

    try {
      await this.client.send(currentBatch);
    } catch (error) {
      console.error("Failed to flush buffer to SQS", error);
    }
  }
}

import { 
  SQSClient, 
  SendMessageBatchCommand, 
  GetQueueUrlCommand, 
  CreateQueueCommand 
} from '@aws-sdk/client-sqs';
import { VotingResultEvent } from '../models/VotationResultEvent';
import { VoteQueue } from '../domain/VoteQueue';

export class SQSVoteQueue implements VoteQueue {
  private client: SQSClient;
  private queueUrl: string = '';
  private buffer: { id: string; body: string }[] = [];
  private readonly batchSize = 10;
  private readonly flushInterval = 1000;

  constructor(region: string, endpoint: string) {
    this.client = new SQSClient({
      region,
      endpoint,
      credentials: {
        accessKeyId: 'test',
        secretAccessKey: 'test',
      },
    });

    setInterval(() => this.flush(), this.flushInterval);
  }

  async initialize(): Promise<void> {
    const queueName = process.env.QUEUE_NAME || 'votes-queue';
    try {
      const data = await this.client.send(new GetQueueUrlCommand({ QueueName: queueName }));
      this.queueUrl = data.QueueUrl || '';
    } catch (error: any) {
      if (error.name === 'QueueDoesNotExist' || error.name === 'AWS.SimpleQueueService.NonExistentQueue') {
        const createData = await this.client.send(new CreateQueueCommand({ QueueName: queueName }));
        this.queueUrl = createData.QueueUrl || '';
      } else {
        throw error;
      }
    }
  }

  async enqueue(vote: VotingResultEvent): Promise<void> {
    this.buffer.push({
      id: vote.id,
      body: JSON.stringify(vote),
    });

    if (this.buffer.length >= this.batchSize) {
      setImmediate(() => this.flush());
    }
  }

  private async flush(): Promise<void> {
    if (this.buffer.length === 0 || !this.queueUrl) return;

    const currentBatch = [...this.buffer];
    this.buffer = [];

    const command = new SendMessageBatchCommand({
      QueueUrl: this.queueUrl,
      Entries: currentBatch.map((msg) => ({
        Id: msg.id,
        MessageBody: msg.body,
      })),
    });

    try {
      await this.client.send(command);
    } catch (error) {
      console.error('Failed to flush buffer to SQS', error);
      // In production, we'd add more robust retry/DLQ logic here
    }
  }
}

import { VoteReader, ResultPublisher } from '../domain/Interfaces';

export class AggregationService {
  private readonly intervalMs = 5000;

  constructor(
    private reader: VoteReader,
    private publisher: ResultPublisher
  ) {}

  async start(): Promise<void> {
    console.log('Aggregator Service (Layered) starting...');
    
    let initialized = false;
    while (!initialized) {
      try {
        await this.publisher.initialize();
        initialized = true;
      } catch (err) {
        console.error('Failed to initialize result publisher, retrying in 5s...', err);
        await new Promise(resolve => setTimeout(resolve, 5000));
      }
    }

    while (true) {
      try {
        const results = await this.reader.getCurrentResults();
        await this.publisher.publish(results);
        console.log(`Aggregated results published at ${results.lastUpdated}`);
      } catch (error) {
        console.error('Aggregation cycle failed', error);
      }
      await new Promise(resolve => setTimeout(resolve, this.intervalMs));
    }
  }
}

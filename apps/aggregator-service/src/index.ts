import * as dotenv from 'dotenv';
import { RedisVoteReader } from './infrastructure/RedisVoteReader';
import { S3ResultPublisher } from './infrastructure/S3ResultPublisher';
import { AggregationService } from './application/AggregationService';

dotenv.config();

// Dependency Injection
const reader = new RedisVoteReader(process.env.REDIS_URL || 'redis://localhost:6379');
const publisher = new S3ResultPublisher(
  process.env.AWS_REGION || 'us-east-1',
  process.env.S3_ENDPOINT || 'http://localhost:4566',
  process.env.BUCKET_NAME || 'voting-results'
);

const service = new AggregationService(reader, publisher);

service.start().catch((err) => {
  console.error('Fatal: Aggregator Service failed to start', err);
  process.exit(1);
});

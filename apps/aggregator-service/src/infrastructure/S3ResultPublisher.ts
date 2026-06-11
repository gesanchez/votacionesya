import { S3Client, PutObjectCommand, HeadBucketCommand, CreateBucketCommand, PutBucketCorsCommand } from '@aws-sdk/client-s3';
import { VotingResults } from '@votacionesya/types';
import { ResultPublisher } from '../domain/Interfaces';

export class S3ResultPublisher implements ResultPublisher {
  private client: S3Client;
  private readonly bucketName: string;

  constructor(region: string, endpoint: string, bucketName: string) {
    this.client = new S3Client({
      region,
      endpoint,
      forcePathStyle: true,
      credentials: {
        accessKeyId: 'test',
        secretAccessKey: 'test',
      },
    });
    this.bucketName = bucketName;
  }

  async initialize(): Promise<void> {
    try {
      await this.client.send(new HeadBucketCommand({ Bucket: this.bucketName }));
    } catch (error: any) {
      if (error.name === 'NotFound' || error.$metadata?.httpStatusCode === 404) {
        await this.client.send(new CreateBucketCommand({ Bucket: this.bucketName }));
        await this.client.send(new PutBucketCorsCommand({
          Bucket: this.bucketName,
          CORSConfiguration: {
            CORSRules: [{
              AllowedOrigins: ['*'],
              AllowedMethods: ['GET', 'HEAD'],
              AllowedHeaders: ['*'],
              MaxAgeSeconds: 3000,
            }],
          },
        }));
      } else {
        throw error;
      }
    }
  }

  async publish(results: VotingResults): Promise<void> {
    await this.client.send(new PutObjectCommand({
      Bucket: this.bucketName,
      Key: 'results.json',
      Body: JSON.stringify(results),
      ContentType: 'application/json',
      ACL: 'public-read',
    }));
  }
}

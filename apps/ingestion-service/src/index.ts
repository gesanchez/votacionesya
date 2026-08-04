// import Fastify from 'fastify';
// import * as dotenv from 'dotenv';
// import { VoteService } from './application/VoteService';
// import { SQSVoteQueue } from './infrastructure/SQSVoteQueue';
// import { RedisVoterStore } from './infrastructure/RedisVoterStore';
// import { PrismaMachineRepository } from './infrastructure/PrismaMachineRepository';
// import { RedisCandidateStore } from './infrastructure/RedisCandidateStore';
// import { PrismaCandidateLoader } from './infrastructure/PrismaCandidateLoader';
// import { VotingResultSchema } from './validations/VoteResult';

// dotenv.config();

// const fastify = Fastify({
//   logger: true,
//   ajv: {
//     customOptions: {
//       allErrors: true,
//       removeAdditional: true,
//     },
//   },
// });

// // Dependency Injection
// const voteQueue = new SQSVoteQueue(
//   process.env.AWS_REGION || 'us-east-1',
//   process.env.SQS_ENDPOINT || 'http://localhost:4566'
// );
// const machineStore = new RedisVoterStore(process.env.REDIS_URL || 'redis://localhost:6379');
// const machineRepo = new PrismaMachineRepository();
// const candidateStore = new RedisCandidateStore(process.env.REDIS_URL || 'redis://localhost:6379');
// const candidateLoader = new PrismaCandidateLoader();
// const voteService = new VoteService(voteQueue, machineStore, machineRepo, candidateStore);

// /**
//  * POST /submit
//  * Accepts a voting result payload from a voting machine.
//  *
//  * Validation pipeline:
//  *  1. Zod schema check (request shape)
//  *  2. Machine fingerprint validation (DB)
//  *  3. Candidate ID validation (Redis Set — seeded from DB at startup)
//  *  4. Idempotency check (Redis)
//  *  5. Enqueue to SQS
//  */
// fastify.post('/vote', async (request, reply) => {
//   // Step 1: Validate request shape with Zod
//   const parsed = VotingResultSchema.safeParse(request.body);
//   if (!parsed.success) {
//     return reply.status(400).send({
//       error: 'Validation failed',
//       details: parsed.error.flatten().fieldErrors,
//     });
//   }

//   try {
//     const id = await voteService.submitResult(parsed.data);
//     return reply.status(202).send({ status: 'Accepted', id });
//   } catch (error: any) {
//     if (error.message === 'INVALID_MACHINE') {
//       return reply.status(403).send({ error: 'Invalid machine or fingerprint mismatch' });
//     }
//     if (error.message === 'INVALID_CANDIDATES') {
//       return reply.status(422).send({
//         error: 'Unknown candidate IDs in votes',
//         unknown: error.unknown,
//       });
//     }
//     if (error.message === 'DUPLICATE_SUBMISSION') {
//       return reply.status(409).send({ error: 'This machine has already submitted results' });
//     }
//     fastify.log.error(error);
//     return reply.status(500).send({ error: 'Internal server error' });
//   }
// });

// /**
//  * GET /health
//  * Simple liveness probe.
//  */
// fastify.get('/health', async (_request, reply) => {
//   return reply.send({ status: 'ok' });
// });

// const start = async () => {
//   let initialized = false;
//   while (!initialized) {
//     try {
//       // Initializes SQS queue + loads candidate list from DB into Redis
//       await voteService.start(candidateLoader);
//       initialized = true;
//     } catch (err) {
//       console.error('Failed to initialize VoteService, retrying in 5s...', err);
//       await new Promise(resolve => setTimeout(resolve, 5000));
//     }
//   }

//   try {
//     await fastify.listen({ port: 3001, host: '0.0.0.0' });
//   } catch (err) {
//     fastify.log.error(err);
//     process.exit(1);
//   }
// };

// start();

import * as dotenv from 'dotenv';
import { container } from './container';
import { connect } from './config/redis';
import { verifyConnection } from './config/sqs';
import { startHttpServer } from './infrastructure/http/server';
dotenv.config();

async function main() {
  try {
    // 1. Fire up underlying cache layers
    await connect();

    // 2. Verify sqs connection
    await verifyConnection()

    // 3. Map and instantiate the whole dependency graph 
    await container.init();

    // 4. Launch HTTP Gateway API
    await startHttpServer(3001, container.logger);
    
    container.logger.info('VotacionesYa Application engine successfully loaded.');
  } catch (error) {
    container.logger.error(`Fatal crash detected during application startup sequence: ${error}`);
    process.exit(1);
  }
}

main();
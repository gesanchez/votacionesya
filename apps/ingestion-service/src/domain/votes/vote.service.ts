import { VoteRepository } from './vote.repository';
import { CandidateRepository } from '../candidates/candidate.repository';
import { MachineCacheRepository } from '../machines/machine.repository';
import { VoteMessaging } from './vote.repository';
import { VotingResultEvent } from '@votacionesya/types';
import { ILogger, LogContext } from '@votacionesya/types';
import { v4 as uuidv4 } from 'uuid';

export class VoteService implements VoteRepository {
  constructor(
    private candidateRepository: CandidateRepository,
    private machineRepository: MachineCacheRepository,
    private queueRepository: VoteMessaging,
    private logger: ILogger
  ) {}

  async processResult(payload: VotingResultEvent): Promise<void> {
    // 1. Validate the machine fingerprint against the database
    const isValid = await this.machineRepository.isValidMachine(payload.machineId, payload.fingerprint);
    if (!isValid) {
      throw new Error('INVALID_MACHINE');
    }

    // 2. Validate all candidate IDs in the votes map against the Redis store (O(1) per ID)
    const candidateIds = payload.votes.map(vote => vote.candidateId);
    const { valid, unknown } = await this.candidateRepository.areValidAll(candidateIds);
    if (!valid) {
      const err = new Error('INVALID_CANDIDATES') as any;
      err.unknown = unknown;
      throw err;
    }

    // 3. Idempotency check — each machine can only submit once
    const alreadySubmitted = await this.machineRepository.hasVoted(payload.machineId);
    if (alreadySubmitted) {
      throw new Error('DUPLICATE_SUBMISSION');
    }

    // 4. Build the event to enqueue
    const event: VotingResultEvent = {
      id: uuidv4(),
      machineId: payload.machineId,
      totalVoters: payload.totalVoters,
      blankVotes: payload.blankVotes,
      nullVotes: payload.nullVotes,
      hashSignature: payload.hashSignature,
      electionId: payload.electionId,
      votes: payload.votes.map((vote) => ({
        candidateId: vote.candidateId,
        votes: vote.votes,
      })),
      timestamp: new Date().toISOString(),
      fingerprint: payload.fingerprint,
    };

    // 5. Mark as submitted before sending to prevent duplicates on retries
    await this.machineRepository.markAsVoted(payload.machineId);

    // 6. Enqueue to SQS for async persistence
    await this.queueRepository.send(event);    
  }

  async loadInitialData(): Promise<void> {

    // Seed Redis with valid candidate IDs from Postgres (single startup DB call)
    const ids = await this.candidateRepository.getAllByElectionActive();
    this.logger.info(`VoteService: ready — ${ids.length} candidate(s) loaded into validation store`);
  }
}

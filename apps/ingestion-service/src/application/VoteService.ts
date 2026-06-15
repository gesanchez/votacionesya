import { VoteQueue } from '../domain/VoteQueue';
import { VoterStore } from '../domain/VoterStore';
import { MachineRepository } from '../domain/MachineRepository';
import { CandidateStore } from '../domain/CandidateStore';
import { VotingResultInput } from '../models/VotationResultInput';
import { VotingResultEvent } from '@votacionesya/types';
import { v4 as uuidv4 } from 'uuid';

export class VoteService {
  constructor(
    private voteQueue: VoteQueue,
    private machineStore: VoterStore,
    private machineRepo: MachineRepository,
    private candidateStore: CandidateStore,
  ) {}

  async submitResult(input: VotingResultInput): Promise<string> {
    // 1. Validate the machine fingerprint against the database
    const isValid = await this.machineRepo.isValidMachine(input.machineId, input.fingerprint);
    if (!isValid) {
      throw new Error('INVALID_MACHINE');
    }

    // 2. Validate all candidate IDs in the votes map against the Redis store (O(1) per ID)
    const candidateIds = input.votes.map(vote => vote.candidateId);
    const { valid, unknown } = await this.candidateStore.validateAll(candidateIds);
    if (!valid) {
      const err = new Error('INVALID_CANDIDATES') as any;
      err.unknown = unknown;
      throw err;
    }

    // 3. Idempotency check — each machine can only submit once
    const alreadySubmitted = await this.machineStore.hasVoted(input.machineId);
    if (alreadySubmitted) {
      throw new Error('DUPLICATE_SUBMISSION');
    }

    // 4. Build the event to enqueue
    const event: VotingResultEvent = {
      id: uuidv4(),
      machineId: input.machineId,
      totalVoters: input.totalVoters,
      blankVotes: input.blankVotes,
      nullVotes: input.nullVotes,
      hashSignature: input.hashSignature,
      electionId: input.electionId,
      votes: input.votes.map((vote) => ({
        candidateId: vote.candidateId,
        votes: vote.votes,
      })),
      timestamp: new Date().toISOString(),
    };

    // 5. Mark as submitted before sending to prevent duplicates on retries
    await this.machineStore.markAsVoted(input.machineId);

    // 6. Enqueue to SQS for async persistence
    await this.voteQueue.enqueue(event);

    return event.id;
  }

  async start(candidateLoader: { loadAllIds(): Promise<string[]> }): Promise<void> {
    await this.voteQueue.initialize();

    // Seed Redis with valid candidate IDs from Postgres (single startup DB call)
    const ids = await candidateLoader.loadAllIds();
    await this.candidateStore.seed(ids);
    console.log(`VoteService: ready — ${ids.length} candidate(s) loaded into validation store`);
  }
}

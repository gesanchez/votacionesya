import { VoteQueue } from '../domain/VoteQueue';
import { VoterStore } from '../domain/VoterStore';
import { MachineRepository } from '../domain/MachineRepository';
import { CandidateStore } from '../domain/CandidateStore';
import { VotingResultInput, VotingResultEvent } from '../validations/voteResult';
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
    const isValid = await this.machineRepo.isValidMachine(input.machine, input.fingerprint);
    if (!isValid) {
      throw new Error('INVALID_MACHINE');
    }

    // 2. Validate all candidate IDs in the votes map against the Redis store (O(1) per ID)
    const candidateIds = Object.keys(input.votes);
    const { valid, unknown } = await this.candidateStore.validateAll(candidateIds);
    if (!valid) {
      const err = new Error('INVALID_CANDIDATES') as any;
      err.unknown = unknown;
      throw err;
    }

    // 3. Idempotency check — each machine can only submit once
    const alreadySubmitted = await this.machineStore.hasVoted(input.machine);
    if (alreadySubmitted) {
      throw new Error('DUPLICATE_SUBMISSION');
    }

    // 4. Build the event to enqueue
    const event: VotingResultEvent = {
      id: uuidv4(),
      machine: input.machine,
      tableNumber: input.tableNumber,
      votingCenter: input.votingCenter,
      municipality: input.municipality,
      state: input.state,
      votes: input.votes,
      totalVoters: input.totalVoters,
      timestamp: new Date().toISOString(),
    };

    // 5. Mark as submitted before sending to prevent duplicates on retries
    await this.machineStore.markAsVoted(input.machine);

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

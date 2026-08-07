
export interface VotingResultEvent {
  id: string;
  machineId: string;
  electionId: string;
  totalVoters: number;
  blankVotes: number;
  nullVotes: number;
  hashSignature: string;
  votes: Array<{
    candidateId: string;
    votes: number;
  }>;
  timestamp: string;
  fingerprint: string;
}
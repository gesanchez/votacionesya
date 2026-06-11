export interface VoterStore {
  /**
   * Returns true if the voter has already cast a vote.
   */
  hasVoted(voterId: string): Promise<boolean>;

  /**
   * Mark the voter as having voted (optimistically).
   */
  markAsVoted(voterId: string): Promise<void>;
}

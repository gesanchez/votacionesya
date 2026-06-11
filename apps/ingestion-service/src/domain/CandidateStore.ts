/**
 * CandidateStore
 * Fast in-memory store (backed by Redis) for validating candidate IDs.
 * Candidates are loaded from DB at startup and cached as a Redis Set.
 */
export interface CandidateStore {
  /**
   * Load a list of valid candidate IDs into the store.
   * Called once at service startup.
   */
  seed(candidateIds: string[]): Promise<void>;

  /**
   * Returns true if all provided candidate IDs are valid.
   * Invalid IDs are returned for detailed error reporting.
   */
  validateAll(candidateIds: string[]): Promise<{ valid: boolean; unknown: string[] }>;
}

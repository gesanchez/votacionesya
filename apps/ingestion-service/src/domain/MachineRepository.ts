export interface MachineRepository {
  /**
   * Validates that a voting machine exists and that its fingerprint matches
   * the registered fingerprint in the database. Returns true if valid.
   */
  isValidMachine(machineId: string, fingerprint: string): Promise<boolean>;
}

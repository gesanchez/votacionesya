export interface MachineRepository {
  isValidMachine(machineId: string, fingerprint: string): Promise<boolean>;
  hasVoted(machineId: string): Promise<boolean>;
}

export interface MachineCacheRepository extends MachineRepository {
  markAsVoted(machineId: string): Promise<void>;
}
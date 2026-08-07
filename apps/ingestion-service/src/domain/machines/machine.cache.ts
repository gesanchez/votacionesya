import {
  MachineCacheRepository as IMachineCacheRepository,
  MachineRepository,
} from "./machine.repository";
import { RedisCacheAdapter } from "../../infrastructure/cache/redis-cache.adapter";
import { CacheKeys } from "@votacionesya/types";

export class MachineCacheRepository implements IMachineCacheRepository {
  private cache: RedisCacheAdapter;
  private db: MachineRepository;
  constructor(cache: RedisCacheAdapter, db: MachineRepository) {
    this.cache = cache;
    this.db = db;
  }
  async isValidMachine(
    machineId: string,
    fingerprint: string,
  ): Promise<boolean> {
    const machineCache = await this.cache.get(
      `${CacheKeys.MACHINES_VALID}:${machineId}`,
    );
    if (machineCache && machineCache === fingerprint) {
      return true;
    }

    const result = await this.db.isValidMachine(machineId, fingerprint);
    // Updating cache
    if (result) {
      await this.cache.set(
        `${CacheKeys.MACHINES_VALID}:${machineId}`,
        fingerprint,
        86400,
      );
    }
    return result;
  }

  async hasVoted(machineId: string): Promise<boolean> {
    const hasVotedCache = await this.cache.get(
      `${CacheKeys.MACHINE_VOTED}:${machineId}`,
    );

    if (hasVotedCache) {
      return true;
    }

    return this.db.hasVoted(machineId);
  }

  async markAsVoted(machineId: string): Promise<void> {
    await this.cache.set(
      `${CacheKeys.MACHINE_VOTED}:${machineId}`,
      '1',
      86400
    );
  }
}
